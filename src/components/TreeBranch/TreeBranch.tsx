import React, { useEffect, useMemo, useState } from 'react'

export type TreeBranchItemKind = 'text' | 'folder'

export interface TreeBranchItem {
  key: string
  label: React.ReactNode
  kind?: TreeBranchItemKind
  icon?: React.ReactNode
  disabled?: boolean
  defaultExpanded?: boolean
  className?: string
  children?: TreeBranchItem[]
}

export interface TreeBranchProps {
  items: TreeBranchItem[]
  activeKey?: string
  defaultActiveKey?: string
  expandedKeys?: string[]
  defaultExpandedKeys?: string[]
  ariaLabel?: string
  className?: string
  onSelect?: (item: TreeBranchItem) => void
  onExpandedChange?: (expandedKeys: string[]) => void
}

const findTreeBranchItemPath = (items: TreeBranchItem[], key: string, ancestors: string[] = []): string[] | null => {
  for (const item of items) {
    if (item.key === key) {
      return ancestors
    }

    if (item.children?.length) {
      const nextAncestors = [...ancestors, item.key]
      const result = findTreeBranchItemPath(item.children, key, nextAncestors)

      if (result) {
        return result
      }
    }
  }

  return null
}

export const findTreeBranchItem = (items: TreeBranchItem[], key: string): TreeBranchItem | null => {
  for (const item of items) {
    if (item.key === key) {
      return item
    }

    if (item.children?.length) {
      const matched = findTreeBranchItem(item.children, key)

      if (matched) {
        return matched
      }
    }
  }

  return null
}

const findInitialActiveKey = (items: TreeBranchItem[], activeKey?: string, defaultActiveKey?: string) => {
  if (activeKey && findTreeBranchItem(items, activeKey) && !findTreeBranchItem(items, activeKey)?.disabled) {
    return activeKey
  }

  if (defaultActiveKey && findTreeBranchItem(items, defaultActiveKey) && !findTreeBranchItem(items, defaultActiveKey)?.disabled) {
    return defaultActiveKey
  }

  const stack = [...items]

  while (stack.length) {
    const current = stack.shift()

    if (!current) {
      break
    }

    if (!current.disabled) {
      return current.key
    }

    if (current.children?.length) {
      stack.unshift(...current.children)
    }
  }

  return ''
}

const collectExpandableKeys = (items: TreeBranchItem[], keys: Set<string> = new Set()) => {
  items.forEach((item) => {
    if (item.children?.length) {
      keys.add(item.key)
      collectExpandableKeys(item.children, keys)
    }
  })

  return keys
}

const collectDefaultExpandedKeys = (items: TreeBranchItem[], keys: string[] = []) => {
  items.forEach((item) => {
    if (item.children?.length) {
      if (item.defaultExpanded) {
        keys.push(item.key)
      }

      collectDefaultExpandedKeys(item.children, keys)
    }
  })

  return keys
}

const normalizeExpandedKeys = (items: TreeBranchItem[], keys: string[]) => {
  const expandableKeys = collectExpandableKeys(items)

  return Array.from(new Set(keys.filter((key) => expandableKeys.has(key))))
}

const getInitialExpandedKeys = (
  items: TreeBranchItem[],
  expandedKeys?: string[],
  defaultExpandedKeys?: string[],
  currentActiveKey?: string,
) => {
  if (expandedKeys) {
    return normalizeExpandedKeys(items, expandedKeys)
  }

  const defaultKeys = normalizeExpandedKeys(items, [...(defaultExpandedKeys ?? []), ...collectDefaultExpandedKeys(items)])
  const ancestorKeys = currentActiveKey ? findTreeBranchItemPath(items, currentActiveKey) ?? [] : []

  return Array.from(new Set([...defaultKeys, ...ancestorKeys]))
}

const areArraysEqual = (left: string[], right: string[]) => {
  if (left.length !== right.length) {
    return false
  }

  return left.every((item, index) => item === right[index])
}

const TreeBranchCaretIcon: React.FC<{ expanded: boolean }> = ({ expanded }) => (
  <svg viewBox={expanded ? '40 224 8 5' : '42 49 5 8'} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    {expanded ? (
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M40.9649 224.743C40.5195 224.743 40.2964 225.281 40.6114 225.596L43.6469 228.632C43.8422 228.827 44.1587 228.827 44.354 228.632L47.3895 225.596C47.7045 225.281 47.4814 224.743 47.036 224.743H40.9649Z"
        fill="currentColor"
      />
    ) : (
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M42.2422 49.7071C42.2422 49.2617 42.7808 49.0386 43.0957 49.3536L46.1313 52.3891C46.3265 52.5843 46.3265 52.9009 46.1313 53.0962L43.0957 56.1317C42.7808 56.4467 42.2422 56.2236 42.2422 55.7782V49.7071Z"
        fill="currentColor"
      />
    )}
  </svg>
)

const TreeBranchFolderIcon = () => (
  <svg viewBox="60 46 16 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M64.5858 46H64C62.067 46 60.5 47.567 60.5 49.5V56.5C60.5 58.433 62.067 60 64 60H72C73.933 60 75.5 58.433 75.5 56.5V50.5C75.5 49.1193 74.3807 48 73 48H67.6213L66.3536 46.7322C65.8847 46.2634 65.2488 46 64.5858 46ZM74 51V50.5C74 49.9477 73.5523 49.5 73 49.5H67.4142C67.149 49.5 66.8946 49.3946 66.7071 49.2071L65.2929 47.7929C65.1054 47.6054 64.851 47.5 64.5858 47.5H64C62.8954 47.5 62 48.3954 62 49.5V51H74ZM62 52.5V56.5C62 57.6046 62.8954 58.5 64 58.5H72C73.1046 58.5 74 57.6046 74 56.5V52.5H62Z"
      fill="currentColor"
    />
  </svg>
)

export const TreeBranch: React.FC<TreeBranchProps> = ({
  items,
  activeKey,
  defaultActiveKey,
  expandedKeys,
  defaultExpandedKeys,
  ariaLabel = '树分支',
  className = '',
  onSelect,
  onExpandedChange,
}) => {
  const baseClass = 'o2-tree-branch'
  const classes = [baseClass, className].filter(Boolean).join(' ')
  const initialActiveKey = useMemo(() => findInitialActiveKey(items, activeKey, defaultActiveKey), [items, activeKey, defaultActiveKey])
  const [internalActiveKey, setInternalActiveKey] = useState(initialActiveKey)
  const normalizedControlledExpandedKeys = useMemo(
    () => normalizeExpandedKeys(items, expandedKeys ?? []),
    [items, expandedKeys],
  )
  const [internalExpandedKeys, setInternalExpandedKeys] = useState(
    getInitialExpandedKeys(items, expandedKeys, defaultExpandedKeys, initialActiveKey),
  )

  useEffect(() => {
    if (activeKey !== undefined) {
      setInternalActiveKey(activeKey)
      return
    }

    if (!internalActiveKey || !findTreeBranchItem(items, internalActiveKey) || findTreeBranchItem(items, internalActiveKey)?.disabled) {
      setInternalActiveKey(findInitialActiveKey(items, undefined, defaultActiveKey))
    }
  }, [activeKey, defaultActiveKey, internalActiveKey, items])

  const currentActiveKey = activeKey ?? internalActiveKey
  const currentExpandedKeys = expandedKeys !== undefined ? normalizedControlledExpandedKeys : internalExpandedKeys
  const activeAncestorKeys = useMemo(
    () => (currentActiveKey ? findTreeBranchItemPath(items, currentActiveKey) ?? [] : []),
    [items, currentActiveKey],
  )

  useEffect(() => {
    if (expandedKeys !== undefined) {
      setInternalExpandedKeys(normalizedControlledExpandedKeys)
      return
    }

    setInternalExpandedKeys((previous) => {
      const normalizedPrevious = normalizeExpandedKeys(items, previous)
      return areArraysEqual(previous, normalizedPrevious) ? previous : normalizedPrevious
    })
  }, [expandedKeys, items, normalizedControlledExpandedKeys])

  useEffect(() => {
    if (expandedKeys !== undefined || !activeAncestorKeys.length) {
      return
    }

    setInternalExpandedKeys((previous) => {
      const nextExpandedKeys = Array.from(new Set([...previous, ...activeAncestorKeys]))
      return areArraysEqual(previous, nextExpandedKeys) ? previous : nextExpandedKeys
    })
  }, [expandedKeys, activeAncestorKeys])

  const updateExpandedKeys = (nextExpandedKeys: string[]) => {
    if (expandedKeys === undefined) {
      setInternalExpandedKeys(nextExpandedKeys)
    }

    onExpandedChange?.(nextExpandedKeys)
  }

  const handleSelect = (item: TreeBranchItem) => {
    if (item.disabled) {
      return
    }

    if (activeKey === undefined) {
      setInternalActiveKey(item.key)
    }

    if (item.children?.length) {
      const nextExpandedKeys = currentExpandedKeys.includes(item.key)
        ? currentExpandedKeys.filter((key) => key !== item.key)
        : [...currentExpandedKeys, item.key]

      updateExpandedKeys(nextExpandedKeys)
    }

    onSelect?.(item)
  }

  const renderNodes = (nodes: TreeBranchItem[], depth = 0): React.ReactNode => {
    return (
      <ul className={depth === 0 ? `${baseClass}__list` : `${baseClass}__children`} role="group">
        {nodes.map((item) => {
          const hasChildren = Boolean(item.children?.length)
          const isExpanded = hasChildren && currentExpandedKeys.includes(item.key)
          const isActive = item.key === currentActiveKey
          const itemClasses = [
            `${baseClass}__item`,
            hasChildren && `${baseClass}__item--expandable`,
            isExpanded && `${baseClass}__item--expanded`,
            item.kind === 'folder' && `${baseClass}__item--folder`,
            isActive && `${baseClass}__item--active`,
            item.disabled && `${baseClass}__item--disabled`,
            item.className,
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <li key={item.key} className={`${baseClass}__node`} role="none">
              <button
                type="button"
                role="treeitem"
                aria-level={depth + 1}
                aria-selected={isActive}
                aria-expanded={hasChildren ? isExpanded : undefined}
                disabled={item.disabled}
                className={itemClasses}
                data-key={item.key}
                onClick={() => handleSelect(item)}
                style={{ '--o2-tree-branch-depth': depth } as React.CSSProperties}
              >
                {hasChildren ? (
                  <span
                    className={`${baseClass}__caret ${isExpanded ? `${baseClass}__caret--expanded` : `${baseClass}__caret--collapsed`}`}
                    aria-hidden="true"
                  >
                    <TreeBranchCaretIcon expanded={isExpanded} />
                  </span>
                ) : null}
                {item.icon ? <span className={`${baseClass}__icon`}>{item.icon}</span> : null}
                {!item.icon && item.kind === 'folder' ? (
                  <span className={`${baseClass}__icon`}>
                    <TreeBranchFolderIcon />
                  </span>
                ) : null}
                <span className={`${baseClass}__label`}>{item.label}</span>
              </button>
              {hasChildren && isExpanded ? renderNodes(item.children ?? [], depth + 1) : null}
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <div className={classes} role="tree" aria-label={ariaLabel}>
      {renderNodes(items)}
    </div>
  )
}
