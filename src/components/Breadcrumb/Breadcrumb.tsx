import React, { useEffect, useMemo, useState } from 'react'

export interface BreadcrumbItem {
  key: string
  label: React.ReactNode
  href?: string
  disabled?: boolean
  current?: boolean
  onClick?: () => void
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  currentKey?: string
  separator?: React.ReactNode
  ariaLabel?: string
  className?: string
  onSelect?: (item: BreadcrumbItem) => void
}

export const findBreadcrumbItem = (items: BreadcrumbItem[], key: string): BreadcrumbItem | null => {
  return items.find((item) => item.key === key) || null
}

const getDefaultCurrentKey = (items: BreadcrumbItem[]) => {
  return items.find((item) => item.current)?.key ?? items[items.length - 1]?.key
}

const BreadcrumbChevron = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  currentKey,
  separator,
  ariaLabel = '面包屑导航',
  className = '',
  onSelect,
}) => {
  const baseClass = 'o2-breadcrumb'
  const classes = [baseClass, className].filter(Boolean).join(' ')
  const separatorNode = separator ?? <BreadcrumbChevron />
  const defaultCurrentKey = useMemo(() => getDefaultCurrentKey(items), [items])
  const [internalCurrentKey, setInternalCurrentKey] = useState(defaultCurrentKey)

  useEffect(() => {
    if (currentKey !== undefined) {
      setInternalCurrentKey(currentKey)
      return
    }

    if (!internalCurrentKey || !items.some((item) => item.key === internalCurrentKey)) {
      setInternalCurrentKey(defaultCurrentKey)
    }
  }, [currentKey, defaultCurrentKey, internalCurrentKey, items])

  const activeKey = currentKey ?? internalCurrentKey ?? defaultCurrentKey

  const handleSelect = (item: BreadcrumbItem) => {
    if (item.disabled) {
      return
    }

    if (currentKey === undefined) {
      setInternalCurrentKey(item.key)
    }

    onSelect?.(item)
    item.onClick?.()
  }

  return (
    <nav className={classes} aria-label={ariaLabel}>
      <ol className={`${baseClass}__list`}>
        {items.map((item, index) => {
          const isCurrent = item.key === activeKey
          const itemClasses = [
            `${baseClass}__item`,
            isCurrent && `${baseClass}__item--current`,
            item.disabled && `${baseClass}__item--disabled`,
          ]
            .filter(Boolean)
            .join(' ')

          const commonProps = {
            className: itemClasses,
            'aria-current': isCurrent ? ('page' as const) : undefined,
          }

          let content: React.ReactNode

          if (item.href && !item.disabled && !isCurrent) {
            content = (
              <a
                {...commonProps}
                href={item.href}
                onClick={() => {
                  handleSelect(item)
                }}
              >
                {item.label}
              </a>
            )
          } else if (!item.disabled && !isCurrent) {
            content = (
              <button
                {...commonProps}
                type="button"
                onClick={() => {
                  handleSelect(item)
                }}
              >
                {item.label}
              </button>
            )
          } else {
            content = <span {...commonProps}>{item.label}</span>
          }

          return (
            <React.Fragment key={item.key}>
              <li className={`${baseClass}__node`}>{content}</li>
              {index < items.length - 1 ? <li className={`${baseClass}__separator`}>{separatorNode}</li> : null}
            </React.Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
