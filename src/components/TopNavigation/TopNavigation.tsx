import React from 'react'

export interface TopNavigationItem {
  key: string
  label: string
  icon?: React.ReactNode
  count?: number
  disabled?: boolean
  onClick?: () => void
}

export interface TopNavigationAction {
  key: string
  icon: React.ReactNode
  label?: string
  onClick?: () => void
}

export interface TopNavigationUser {
  name: string
  displayName?: string
  avatar?: React.ReactNode
  onClick?: () => void
}

export interface TopNavigationProps {
  logo?: React.ReactNode
  items: TopNavigationItem[]
  activeKey?: string
  actions?: TopNavigationAction[]
  user?: TopNavigationUser
  workspaceName?: string
  locale?: string
  ariaLabel?: string
  onSelect?: (item: TopNavigationItem) => void
  className?: string
}

export const findTopNavigationItem = (items: TopNavigationItem[], key: string): TopNavigationItem | null => {
  return items.find((item) => item.key === key) || null
}

const TopNavigationLocaleIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path d="M2.75 6H13.25" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M2.75 10H13.25" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M8 2C9.419 3.45887 10.2105 5.41824 10.2105 8C10.2105 10.5818 9.419 12.5411 8 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M8 2C6.581 3.45887 5.78947 5.41824 5.78947 8C5.78947 10.5818 6.581 12.5411 8 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
)

export const TopNavigation: React.FC<TopNavigationProps> = ({
  logo,
  items,
  activeKey,
  actions = [],
  user,
  workspaceName,
  locale = 'EN',
  ariaLabel = '顶部导航',
  onSelect,
  className = '',
}) => {
  const baseClass = 'o2-top-navigation'
  const classes = [baseClass, className].filter(Boolean).join(' ')
  const displayName = user ? user.displayName ?? user.name : ''

  return (
    <header className={classes}>
      <div className={`${baseClass}__left`}>
        <div className={`${baseClass}__logo`}>
          {logo || <span className={`${baseClass}__logo-fallback`}>O2</span>}
        </div>

        <nav className={`${baseClass}__items`} aria-label={ariaLabel}>
          {items.map((item) => {
            const isActive = activeKey === item.key
            const itemClasses = [
              `${baseClass}__item`,
              isActive && `${baseClass}__item--active`,
              item.disabled && `${baseClass}__item--disabled`,
            ]
              .filter(Boolean)
              .join(' ')

            return (
              <button
                key={item.key}
                type="button"
                className={itemClasses}
                disabled={item.disabled}
                onClick={() => {
                  if (item.disabled) {
                    return
                  }

                  onSelect?.(item)
                  item.onClick?.()
                }}
              >
                {item.icon && <span className={`${baseClass}__item-icon`}>{item.icon}</span>}
                <span className={`${baseClass}__item-label`}>{item.label}</span>
                {item.count !== undefined && <span className={`${baseClass}__item-count`}>{item.count}</span>}
              </button>
            )
          })}
        </nav>
      </div>

      <div className={`${baseClass}__right`}>
        {actions.length > 0 && (
          <div className={`${baseClass}__actions`}>
            {actions.map((action) => (
              <button
                key={action.key}
                type="button"
                className={`${baseClass}__action`}
                onClick={action.onClick}
                title={action.label || action.key}
                aria-label={action.label || action.key}
              >
                {action.icon}
              </button>
            ))}
          </div>
        )}

        {locale && (
          <div className={`${baseClass}__locale`}>
            <span className={`${baseClass}__locale-icon`}>
              <TopNavigationLocaleIcon />
            </span>
            <span>{locale}</span>
          </div>
        )}

        {(actions.length > 0 || locale) && workspaceName && <span className={`${baseClass}__divider`} aria-hidden="true" />}

        {workspaceName && (
          <div className={`${baseClass}__workspace`} title={workspaceName}>
            {workspaceName}
          </div>
        )}

        {workspaceName && user && <span className={`${baseClass}__divider`} aria-hidden="true" />}

        {user && (
          <button
            type="button"
            className={[
              `${baseClass}__user`,
              !displayName && `${baseClass}__user--compact`,
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={user.onClick}
            aria-label={user.name}
          >
            {user.avatar || <span className={`${baseClass}__avatar`}>{user.name.charAt(0).toUpperCase()}</span>}
            {displayName && (
              <span className={`${baseClass}__username`} title={displayName}>
                {displayName}
              </span>
            )}
          </button>
        )}
      </div>
    </header>
  )
}
