import React, { useEffect, useMemo, useState } from 'react'

export type TabsVariant = 'primary' | 'secondary'

export interface TabsItem {
  key: string
  label: React.ReactNode
  icon?: React.ReactNode
  disabled?: boolean
}

export interface TabsProps {
  items: TabsItem[]
  activeKey?: string
  defaultActiveKey?: string
  variant?: TabsVariant
  ariaLabel?: string
  className?: string
  onSelect?: (item: TabsItem) => void
}

export const findTabsItem = (items: TabsItem[], key: string): TabsItem | null => {
  return items.find((item) => item.key === key) || null
}

const findInitialActiveKey = (items: TabsItem[], activeKey?: string, defaultActiveKey?: string) => {
  if (activeKey && items.some((item) => item.key === activeKey && !item.disabled)) {
    return activeKey
  }

  if (defaultActiveKey && items.some((item) => item.key === defaultActiveKey && !item.disabled)) {
    return defaultActiveKey
  }

  return items.find((item) => !item.disabled)?.key ?? ''
}

const TabsListIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="3.25" cy="4" r="1" fill="currentColor" />
    <circle cx="3.25" cy="8" r="1" fill="currentColor" />
    <circle cx="3.25" cy="12" r="1" fill="currentColor" />
    <path d="M5.75 4H12.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M5.75 8H12.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M5.75 12H12.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const Tabs: React.FC<TabsProps> = ({
  items,
  activeKey,
  defaultActiveKey,
  variant = 'primary',
  ariaLabel = '标签页',
  className = '',
  onSelect,
}) => {
  const baseClass = 'o2-tabs'
  const classes = [baseClass, `${baseClass}--${variant}`, className].filter(Boolean).join(' ')
  const initialActiveKey = useMemo(() => findInitialActiveKey(items, activeKey, defaultActiveKey), [items, activeKey, defaultActiveKey])
  const [internalActiveKey, setInternalActiveKey] = useState(initialActiveKey)

  useEffect(() => {
    if (activeKey !== undefined) {
      setInternalActiveKey(activeKey)
      return
    }

    if (!internalActiveKey || !items.some((item) => item.key === internalActiveKey && !item.disabled)) {
      setInternalActiveKey(findInitialActiveKey(items, undefined, defaultActiveKey))
    }
  }, [activeKey, defaultActiveKey, internalActiveKey, items])

  const currentActiveKey = activeKey ?? internalActiveKey

  const handleSelect = (item: TabsItem) => {
    if (item.disabled) {
      return
    }

    if (activeKey === undefined) {
      setInternalActiveKey(item.key)
    }

    onSelect?.(item)
  }

  return (
    <div className={classes} role="tablist" aria-label={ariaLabel}>
      {items.map((item) => {
        const isActive = item.key === currentActiveKey
        const itemClasses = [
          `${baseClass}__item`,
          isActive && `${baseClass}__item--active`,
          item.disabled && `${baseClass}__item--disabled`,
          variant === 'secondary' && `${baseClass}__item--with-icon`,
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={itemClasses}
            disabled={item.disabled}
            onClick={() => handleSelect(item)}
          >
            {variant === 'secondary' ? <span className={`${baseClass}__icon`}>{item.icon ?? <TabsListIcon />}</span> : null}
            <span className={`${baseClass}__label`}>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
