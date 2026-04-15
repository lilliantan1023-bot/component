import React, { useState } from 'react'

export interface O2BasicTemplateProps {
  children?: React.ReactNode
  className?: string
  activeTopKey?: string
  defaultActiveTopKey?: string
  activeSideKey?: string
  defaultActiveSideKey?: string
  onTopItemChange?: (key: string) => void
  onSideItemChange?: (key: string) => void
}

type FixedMasterNavItem = {
  key: string
  label: string
  icon: React.ReactNode
}

type FixedMasterSideItem = {
  key: string
  label?: string
  icon: React.ReactNode
}

const DEFAULT_TOP_KEY = 'creative-center'
const DEFAULT_SIDE_KEY = 'account'

const MasterTemplateBrandMark = () => (
  <svg viewBox="35 625 34 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M57.32 647.041V643.46C56 646.13 53.5 648.69 49.75 648.69C44.84 648.69 40.849 644.69 40.849 639.76C40.849 634.84 44.84 630.84 49.75 630.84C53.5 630.84 56 633.4 57.32 636.061V632.514C59.049 634.084 60.139 637.24 60.139 639.76C60.139 642.28 59.049 645.472 57.32 647.041ZM68.46 639.76C68.46 637.76 67.53 635.88 66.45 634.25L66.57 638.17C65.88 638.17 66.16 637.101 65.549 635.15C64.269 631.09 61.2 627.62 57.32 625.97V628.351C56.309 626.83 53.126 625 49.75 625C41.61 625 35 631.61 35 639.76C35 647.91 41.61 654.52 49.75 654.52C53.181 654.52 56.309 652.69 57.32 651.17V653.55C61.2 651.9 64.269 648.44 65.549 644.38C66.16 642.42 65.877 641.351 66.57 641.351L66.45 645.27C67.53 643.641 68.46 641.76 68.46 639.76Z"
      fill="currentColor"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M69.5004 652.395L68.4194 653.476H64.1094L67.6234 649.961C68.0484 649.556 68.2294 649.235 68.2294 648.893C68.2294 648.401 67.8964 648.084 67.3784 648.084C66.7764 648.084 66.4324 648.429 66.4324 649.028V649.088H65.1514V649.028C65.1514 647.836 66.0804 647.004 67.4144 647.004C68.7024 647.004 69.5034 647.728 69.5034 648.893C69.5034 649.52 69.1914 650.132 68.5794 650.709L66.7794 652.395H69.5004Z"
      fill="currentColor"
    />
  </svg>
)

const MasterTemplateBriefcaseIcon = () => (
  <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M6.75 4.5V3.75C6.75 3.336 7.086 3 7.5 3H10.5C10.914 3 11.25 3.336 11.25 3.75V4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <rect x="2.25" y="4.5" width="13.5" height="10.5" rx="2.2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M2.25 8.25C4.208 9.125 6.488 9.562 9 9.562C11.512 9.562 13.792 9.125 15.75 8.25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

const MasterTemplateDatabaseIcon = () => (
  <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="9" cy="4.5" rx="5.25" ry="2.25" stroke="currentColor" strokeWidth="1.4" />
    <path d="M3.75 4.5V8.25C3.75 9.493 6.1 10.5 9 10.5C11.9 10.5 14.25 9.493 14.25 8.25V4.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M3.75 8.25V12C3.75 13.243 6.1 14.25 9 14.25C11.9 14.25 14.25 13.243 14.25 12V8.25" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

const MasterTemplateCreativeIcon = () => (
  <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3" y="3.75" width="12" height="10.5" rx="2.2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M7.125 7.5L10.125 9.375L7.125 11.25V7.5Z" fill="currentColor" />
    <path d="M12.75 5.25H14.25V6.75" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const MasterTemplateMediaIcon = () => (
  <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="9" cy="9" r="5.25" stroke="currentColor" strokeWidth="1.4" />
    <path d="M12.75 5.25C10.687 5.25 9 6.937 9 9C9 11.063 7.313 12.75 5.25 12.75" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

const MasterTemplateGridIcon = () => (
  <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3.25" y="3.25" width="4.5" height="4.5" rx="1.1" stroke="currentColor" strokeWidth="1.4" />
    <rect x="10.25" y="3.25" width="4.5" height="4.5" rx="1.1" stroke="currentColor" strokeWidth="1.4" />
    <rect x="3.25" y="10.25" width="4.5" height="4.5" rx="1.1" stroke="currentColor" strokeWidth="1.4" />
    <rect x="10.25" y="10.25" width="4.5" height="4.5" rx="1.1" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

const MasterTemplateToolboxIcon = () => (
  <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M5.25 6V4.875C5.25 4.254 5.754 3.75 6.375 3.75H11.625C12.246 3.75 12.75 4.254 12.75 4.875V6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <rect x="3" y="6" width="12" height="8.25" rx="2.2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M7.125 9H10.875" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

const MasterTemplateAccountIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.6" />
    <path d="M6.75 18.25C6.75 15.9028 9.1005 14 12 14C14.8995 14 17.25 15.9028 17.25 18.25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

const MasterTemplateMediaListIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4.5" width="16" height="15" rx="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 9H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 12.5H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 16H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="17" cy="16" r="1.6" fill="currentColor" />
  </svg>
)

const MasterTemplateChannelIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="6.25" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="6.25" cy="16.25" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="17.75" cy="16.25" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10.9 8.35L7.45 13.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M13.1 8.35L16.55 13.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const MasterTemplateSettlementIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3.75" y="6" width="16.5" height="12" rx="3.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8.25 12H15.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M9 9L6.75 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M15 9L17.25 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const MasterTemplateLinkIcon = () => (
  <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M7.03 10.97L10.97 7.03" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M6.375 12.75H5.625C4.174 12.75 3 11.576 3 10.125C3 8.674 4.174 7.5 5.625 7.5H6.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M11.25 10.5H12.375C13.826 10.5 15 9.326 15 7.875C15 6.424 13.826 5.25 12.375 5.25H11.625" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const MasterTemplateDocIcon = () => (
  <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M5.25 3.75H10.5L13.5 6.75V14.25C13.5 14.664 13.164 15 12.75 15H5.25C4.836 15 4.5 14.664 4.5 14.25V4.5C4.5 4.086 4.836 3.75 5.25 3.75Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M10.5 3.75V6.75H13.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M7.125 9H10.875" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

const fixedMasterTopItems: FixedMasterNavItem[] = [
  { key: 'delivery-tools', label: '投放工具', icon: <MasterTemplateBriefcaseIcon /> },
  { key: 'data-center', label: '数据中心', icon: <MasterTemplateDatabaseIcon /> },
  { key: 'creative-center', label: '素材中心', icon: <MasterTemplateCreativeIcon /> },
  { key: 'media-center', label: '媒体中心', icon: <MasterTemplateMediaIcon /> },
  { key: 'app-center', label: '应用中心', icon: <MasterTemplateGridIcon /> },
  { key: 'toolbox', label: '工具箱', icon: <MasterTemplateToolboxIcon /> },
]

const fixedMasterSideItems: FixedMasterSideItem[] = [
  { key: 'account', label: '账户管理', icon: <MasterTemplateAccountIcon /> },
  { key: 'media', label: '媒体列表', icon: <MasterTemplateMediaListIcon /> },
  { key: 'channel', label: '渠道号…', icon: <MasterTemplateChannelIcon /> },
  { key: 'settlement', label: '结算管理', icon: <MasterTemplateSettlementIcon /> },
]

const fixedMasterFooterItems: FixedMasterSideItem[] = [
  { key: 'link', icon: <MasterTemplateLinkIcon /> },
  { key: 'doc', icon: <MasterTemplateDocIcon /> },
]

export const O2BasicTemplate: React.FC<O2BasicTemplateProps> = ({
  children,
  className = '',
  activeTopKey,
  defaultActiveTopKey = DEFAULT_TOP_KEY,
  activeSideKey,
  defaultActiveSideKey = DEFAULT_SIDE_KEY,
  onTopItemChange,
  onSideItemChange,
}) => {
  const baseClass = 'o2-fixed-master-layout'
  const classes = [baseClass, className].filter(Boolean).join(' ')
  const [innerActiveTopKey, setInnerActiveTopKey] = useState(defaultActiveTopKey)
  const [innerActiveSideKey, setInnerActiveSideKey] = useState(defaultActiveSideKey)
  const currentActiveTopKey = activeTopKey ?? innerActiveTopKey
  const currentActiveSideKey = activeSideKey ?? innerActiveSideKey

  const handleTopItemClick = (key: string) => {
    if (activeTopKey === undefined) {
      setInnerActiveTopKey(key)
    }

    onTopItemChange?.(key)
  }

  const handleSideItemClick = (key: string) => {
    if (activeSideKey === undefined) {
      setInnerActiveSideKey(key)
    }

    onSideItemChange?.(key)
  }

  return (
    <div className={classes}>
      <header className={`${baseClass}__topbar`}>
        <div className={`${baseClass}__brand`} aria-label="基础模版品牌标识">
          <span className={`${baseClass}__brand-mark`}>
            <MasterTemplateBrandMark />
          </span>
        </div>

        <nav className={`${baseClass}__top-menu`} aria-label="基础模版顶部导航">
          {fixedMasterTopItems.map((item) => {
            const isActive = currentActiveTopKey === item.key

            return (
              <button
                key={item.key}
                type="button"
                className={[
                  `${baseClass}__top-item`,
                  isActive && `${baseClass}__top-item--active`,
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleTopItemClick(item.key)}
              >
                <span className={`${baseClass}__top-item-icon`}>{item.icon}</span>
                <span className={`${baseClass}__top-item-label`}>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </header>

      <div className={`${baseClass}__body`}>
        <aside className={`${baseClass}__sidebar`}>
          <div className={`${baseClass}__sidebar-main`}>
            <div className={`${baseClass}__game`}>
              <div className={`${baseClass}__game-cover`} aria-hidden="true">
                <span className={`${baseClass}__game-cover-glow`} />
                <span className={`${baseClass}__game-cover-badge`}>S15</span>
              </div>
              <span className={`${baseClass}__game-title`}>王者荣耀</span>
            </div>

            <nav className={`${baseClass}__side-menu`} aria-label="基础模版侧边导航">
              {fixedMasterSideItems.map((item) => {
                const isActive = currentActiveSideKey === item.key

                return (
                  <button
                    key={item.key}
                    type="button"
                    className={[
                      `${baseClass}__side-item`,
                      isActive && `${baseClass}__side-item--active`,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSideItemClick(item.key)}
                  >
                    <span className={`${baseClass}__side-item-icon`}>{item.icon}</span>
                    <span className={`${baseClass}__side-item-label`} title={item.label}>
                      {item.label}
                    </span>
                  </button>
                )
              })}
            </nav>
          </div>

          <div className={`${baseClass}__side-footer`}>
            {fixedMasterFooterItems.map((item) => (
              <span key={item.key} className={`${baseClass}__side-footer-item`}>
                {item.icon}
              </span>
            ))}
          </div>
        </aside>

        <main className={`${baseClass}__main`}>
          <div className={`${baseClass}__surface`}>
            <div className={`${baseClass}__surface-inner`}>{children}</div>
          </div>
        </main>
      </div>
    </div>
  )
}
