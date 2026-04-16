import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const previewDir = path.join(__dirname, 'preview-dist')
const assetsDir = path.join(previewDir, 'assets')
const indexHtmlPath = path.join(previewDir, 'index.html')

const args = new Set(process.argv.slice(2))
const isLiveExactMode = args.has('--live-exact')
const outputHtmlPath = path.join(
  __dirname,
  isLiveExactMode ? 'O2组件库预览-4180真实镜像.html' : 'O2组件库预览-4180分享版.html',
)

const mimeTypes = {
  '.css': 'text/css',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

function ensureFileExists(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`文件不存在：${path.relative(__dirname, filePath)}`)
  }
}

function getMimeType(filePath) {
  return mimeTypes[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream'
}

function toDataUrl(filePath) {
  const buffer = fs.readFileSync(filePath)
  return `data:${getMimeType(filePath)};base64,${buffer.toString('base64')}`
}

function escapeInlineScript(jsText) {
  return jsText.replace(/<\/script/gi, '<\\/script')
}

function escapeInlineStyle(cssText) {
  return cssText.replace(/<\/style/gi, '<\\/style')
}

function replaceAssetUrls(source, assetMap) {
  let output = source

  for (const [assetName, dataUrl] of assetMap.entries()) {
    const rawPath = `/assets/${assetName}`
    const encodedPath = `/assets/${encodeURI(assetName)}`

    output = output.split(rawPath).join(dataUrl)
    if (encodedPath !== rawPath) {
      output = output.split(encodedPath).join(dataUrl)
    }
  }

  return output
}

function resolvePreviewAsset(assetPath) {
  return path.join(previewDir, assetPath.replace(/^\//, ''))
}

function buildSingleFileFromPreviewBuild() {
  ensureFileExists(indexHtmlPath)
  ensureFileExists(assetsDir)

  const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8')
  const scriptMatch = indexHtml.match(/<script\s+type="module"\s+crossorigin\s+src="([^"]+)"><\/script>/i)
  const styleMatch = indexHtml.match(/<link\s+rel="stylesheet"\s+crossorigin\s+href="([^"]+)">/i)

  if (!scriptMatch || !styleMatch) {
    throw new Error('未在 preview-dist/index.html 中找到入口 JS 或 CSS 引用')
  }

  const entryJsPath = resolvePreviewAsset(scriptMatch[1])
  const entryCssPath = resolvePreviewAsset(styleMatch[1])

  ensureFileExists(entryJsPath)
  ensureFileExists(entryCssPath)

  const entryAssetNames = new Set([path.basename(entryJsPath), path.basename(entryCssPath)])
  const assetMap = new Map()
  for (const assetName of fs.readdirSync(assetsDir)) {
    if (entryAssetNames.has(assetName)) {
      continue
    }

    const assetPath = path.join(assetsDir, assetName)
    if (fs.statSync(assetPath).isFile()) {
      assetMap.set(assetName, toDataUrl(assetPath))
    }
  }

  let jsText = fs.readFileSync(entryJsPath, 'utf8')
  let cssText = fs.readFileSync(entryCssPath, 'utf8')

  jsText = replaceAssetUrls(jsText, assetMap)
  cssText = replaceAssetUrls(cssText, assetMap)

  const inlinedHtml = indexHtml
    .replace(styleMatch[0], () => '<link rel="icon" href="data:," /><style>\n' + escapeInlineStyle(cssText) + '\n</style>')
    .replace(scriptMatch[0], () => '<script type="module">\n' + escapeInlineScript(jsText) + '\n</script>')

  fs.writeFileSync(outputHtmlPath, inlinedHtml, 'utf8')

  return {
    mode: 'preview-build',
    outputHtmlPath,
    htmlSize: fs.statSync(outputHtmlPath).size,
  }
}

const liveInlineSnapshot = async () => {
  const toDataUrlFromUrl = async (url) => {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`资源加载失败: ${url}`)
    }

    const blob = await response.blob()
    return await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
      reader.readAsDataURL(blob)
    })
  }

  const replaceCssUrls = async (cssText, baseHref) => {
    const matches = [...cssText.matchAll(/url\(([^)]+)\)/g)]
    let output = cssText
    const visited = new Set()

    for (const match of matches) {
      const rawValue = match[1]?.trim() ?? ''
      const assetValue = rawValue.replace(/^['"]|['"]$/g, '')
      if (!assetValue || visited.has(assetValue) || assetValue.startsWith('data:') || assetValue.startsWith('blob:') || assetValue.startsWith('#')) {
        continue
      }

      visited.add(assetValue)

      try {
        const absoluteUrl = new URL(assetValue, baseHref).href
        const dataUrl = await toDataUrlFromUrl(absoluteUrl)
        output = output.split(match[0]).join(`url("${dataUrl}")`)
      } catch (error) {
        // 保留原始 url，避免单个资源失败时整页导出失败
      }
    }

    return output
  }

  for (const link of Array.from(document.querySelectorAll('link[rel="stylesheet"]'))) {
    try {
      const cssText = await fetch(link.href).then((response) => response.text())
      const style = document.createElement('style')
      style.textContent = await replaceCssUrls(cssText, link.href)
      link.replaceWith(style)
    } catch (error) {
      // ignore
    }
  }

  for (const style of Array.from(document.querySelectorAll('style'))) {
    style.textContent = await replaceCssUrls(style.textContent || '', location.href)
  }

  for (const image of Array.from(document.images)) {
    const src = image.getAttribute('src')
    if (!src || src.startsWith('data:') || src.startsWith('blob:')) {
      continue
    }

    try {
      image.src = await toDataUrlFromUrl(new URL(src, location.href).href)
    } catch (error) {
      // ignore
    }
  }

  for (const source of Array.from(document.querySelectorAll('source[src], source[srcset]'))) {
    const src = source.getAttribute('src')
    if (src && !src.startsWith('data:') && !src.startsWith('blob:')) {
      try {
        source.src = await toDataUrlFromUrl(new URL(src, location.href).href)
      } catch (error) {
        // ignore
      }
    }

    const srcset = source.getAttribute('srcset')
    if (srcset && !srcset.startsWith('data:') && !srcset.startsWith('blob:')) {
      const firstSrc = srcset.split(',')[0]?.trim().split(/\s+/)[0]
      if (firstSrc) {
        try {
          const dataUrl = await toDataUrlFromUrl(new URL(firstSrc, location.href).href)
          source.setAttribute('srcset', dataUrl)
        } catch (error) {
          // ignore
        }
      }
    }
  }

  document.querySelectorAll('script').forEach((script) => script.remove())
  document.querySelectorAll('link[rel="modulepreload"]').forEach((link) => link.remove())

  if (!document.querySelector('link[rel="icon"]')) {
    const icon = document.createElement('link')
    icon.rel = 'icon'
    icon.href = 'data:,'
    document.head.append(icon)
  }

  return {
    title: document.title,
    bodyClassName: document.body.className,
  }
}

function runPlaywright(args) {
  return execFileSync('playwright-cli', args, {
    cwd: __dirname,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  })
}

function extractResultBlock(output) {
  const match = output.match(/### Result\s*([\s\S]*?)(?:\n### |$)/)
  if (!match) {
    throw new Error('未能从 playwright-cli 输出中提取 Result 区段')
  }
  return match[1].trim()
}

function parseEvalStringResult(output) {
  const resultBlock = extractResultBlock(output)
  try {
    return JSON.parse(resultBlock)
  } catch (error) {
    throw new Error('无法解析 playwright-cli 返回的 HTML 内容')
  }
}

function buildExactSnapshotFromLivePreview() {
  const sessionName = 'exact4180'
  runPlaywright(['-s=' + sessionName, 'open', 'http://127.0.0.1:4180/', '--browser=chrome'])

  const runCode = `async page => {
    await page.waitForLoadState('networkidle').catch(() => {})
    await page.waitForTimeout(300)
    await page.evaluate(${liveInlineSnapshot.toString()})
    return await page.title()
  }`

  runPlaywright(['-s=' + sessionName, 'run-code', runCode])
  const evalOutput = runPlaywright(['-s=' + sessionName, 'eval', 'document.documentElement.outerHTML'])
  let html = parseEvalStringResult(evalOutput)

  if (!/^<!doctype html>/i.test(html.trim())) {
    html = '<!doctype html>\n' + html
  }

  fs.writeFileSync(outputHtmlPath, html, 'utf8')

  return {
    mode: 'live-exact',
    outputHtmlPath,
    htmlSize: fs.statSync(outputHtmlPath).size,
  }
}

try {
  const result = isLiveExactMode ? buildExactSnapshotFromLivePreview() : buildSingleFileFromPreviewBuild()
  console.log(`导出模式：${result.mode}`)
  console.log(`已生成：${path.relative(__dirname, result.outputHtmlPath)}`)
  console.log(`文件大小：${result.htmlSize} bytes`)
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
}
