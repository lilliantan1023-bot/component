import React, { useEffect, useId, useMemo, useRef, useState } from 'react'

export type CascaderSize = 'large' | 'medium' | 'small'
export type CascaderStatus = 'default' | 'error'

export interface CascaderOption {
  key: string
  label: React.ReactNode
  disabled?: boolean
  children?: CascaderOption[]
}

export interface CascaderSelectPayload {
  option: CascaderOption
  path: CascaderOption[]
  keys: string[]
}

export interface CascaderProps {
  value?: React.ReactNode
  placeholder?: React.ReactNode
  size?: CascaderSize
  status?: CascaderStatus
  disabled?: boolean
  open?: boolean
  defaultOpen?: boolean
  selectedKeys?: string[]
  defaultSelectedKeys?: string[]
  options?: CascaderOption[]
  className?: string
  dropdownClassName?: string
  ariaLabel?: string
  listAriaLabel?: string
  onOpenChange?: (open: boolean) => void
  onSelect?: (payload: CascaderSelectPayload) => void
}

const CascaderChevronDownIcon = () => (
  <svg viewBox="223 47 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M224.288 47.4697C223.995 47.1768 223.52 47.1768 223.227 47.4697C222.935 47.7626 222.935 48.2374 223.227 48.5303L227.47 52.773C227.763 53.0659 228.238 53.0659 228.531 52.773L232.773 48.5303C233.066 48.2374 233.066 47.7626 232.773 47.4697C232.481 47.1768 232.006 47.1768 231.713 47.4697L228 51.182L224.288 47.4697Z"
      fill="currentColor"
    />
  </svg>
)

const CascaderChevronUpIcon = () => (
  <svg viewBox="223 47 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M224.288 52.5303C223.995 52.8232 223.52 52.8232 223.227 52.5303C222.935 52.2374 222.935 51.7626 223.227 51.4697L227.47 47.227C227.763 46.9341 228.238 46.9341 228.531 47.227L232.773 51.4697C233.066 51.7626 233.066 52.2374 232.773 52.5303C232.481 52.8232 232.006 52.8232 231.713 52.5303L228 48.818L224.288 52.5303Z"
      fill="currentColor"
    />
  </svg>
)

const CascaderArrowRightIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4.75 2.25L8.5 6L4.75 9.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const hasRenderableValue = (value: React.ReactNode) => {
  return value !== undefined && value !== null && !(typeof value === 'string' && value.length === 0)
}

const findPathByKeys = (options: CascaderOption[], keys: string[]) => {
  if (keys.length === 0) {
    return [] as CascaderOption[]
  }

  const path: CascaderOption[] = []
  let currentOptions = options

  for (const key of keys) {
    const matched = currentOptions.find((option) => option.key === key)
    if (!matched) {
      break
    }

    path.push(matched)
    currentOptions = matched.children ?? []
  }

  return path
}

const buildColumns = (options: CascaderOption[], activeKeys: string[]) => {
  const columns: CascaderOption[][] = []
  let currentOptions = options
  let depth = 0

  while (currentOptions.length > 0) {
    columns.push(currentOptions)
    const nextKey = activeKeys[depth]
    const nextOption = currentOptions.find((option) => option.key === nextKey)

    if (!nextOption?.children?.length) {
      break
    }

    currentOptions = nextOption.children
    depth += 1
  }

  return columns
}

export const Cascader: React.FC<CascaderProps> = ({
  value,
  placeholder = '请选择',
  size = 'large',
  status = 'default',
  disabled = false,
  open,
  defaultOpen = false,
  selectedKeys,
  defaultSelectedKeys = [],
  options = [],
  className = '',
  dropdownClassName = '',
  ariaLabel = '级联选择器',
  listAriaLabel,
  onOpenChange,
  onSelect,
}) => {
  const listId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const isOpenControlled = open !== undefined
  const isSelectedControlled = selectedKeys !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const [internalSelectedKeys, setInternalSelectedKeys] = useState(defaultSelectedKeys)
  const [activeKeys, setActiveKeys] = useState<string[]>(defaultSelectedKeys)

  const isOpen = disabled ? false : (open ?? internalOpen)
  const currentSelectedKeys = selectedKeys ?? internalSelectedKeys

  const selectedPath = useMemo(() => findPathByKeys(options, currentSelectedKeys), [options, currentSelectedKeys])
  const displayValue = hasRenderableValue(value) ? value : selectedPath.map((item) => item.label).join(' / ')
  const hasValue = hasRenderableValue(displayValue)
  const columns = useMemo(() => buildColumns(options, activeKeys), [options, activeKeys])
  const hasOptions = options.length > 0
  const baseClass = 'o2-cascader'

  useEffect(() => {
    if (disabled && !isOpenControlled) {
      setInternalOpen(false)
    }
  }, [disabled, isOpenControlled])

  const closeDropdown = () => {
    if (!isOpen) {
      return
    }

    if (!isOpenControlled) {
      setInternalOpen(false)
    }

    setActiveKeys([])
    onOpenChange?.(false)
  }

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        closeDropdown()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDropdown()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleToggle = () => {
    if (disabled) {
      return
    }

    const nextOpen = !isOpen

    if (!isOpenControlled) {
      setInternalOpen(nextOpen)
    }

    if (nextOpen) {
      setActiveKeys([])
    }

    onOpenChange?.(nextOpen)
  }

  const handleOptionClick = (option: CascaderOption, path: CascaderOption[]) => {
    if (option.disabled) {
      return
    }

    const nextActiveKeys = path.map((item) => item.key)
    setActiveKeys(nextActiveKeys)

    if (option.children?.length) {
      return
    }

    if (!isSelectedControlled) {
      setInternalSelectedKeys(nextActiveKeys)
    }

    onSelect?.({
      option,
      path,
      keys: nextActiveKeys,
    })

    if (!isOpenControlled) {
      setInternalOpen(false)
    }

    onOpenChange?.(false)
  }

  const wrapperClasses = [
    `${baseClass}-field`,
    `${baseClass}-field--${size}`,
    isOpen && `${baseClass}-field--open`,
    disabled && `${baseClass}-field--disabled`,
  ]
    .filter(Boolean)
    .join(' ')

  const triggerClasses = [
    baseClass,
    `${baseClass}--${size}`,
    isOpen && `${baseClass}--open`,
    status === 'error' && `${baseClass}--error`,
    disabled && `${baseClass}--disabled`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div ref={rootRef} className={wrapperClasses}>
      <button
        type="button"
        className={triggerClasses}
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={hasOptions ? listId : undefined}
        aria-haspopup={hasOptions ? 'tree' : undefined}
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onClick={handleToggle}
      >
        <span className={`${baseClass}__value ${!hasValue ? `${baseClass}__value--placeholder` : ''}`}>
          {hasValue ? displayValue : placeholder}
        </span>
        <span className={`${baseClass}__caret`} aria-hidden="true">
          {isOpen ? <CascaderChevronUpIcon /> : <CascaderChevronDownIcon />}
        </span>
      </button>

      {isOpen && hasOptions ? (
        <div className={[`${baseClass}__dropdown`, dropdownClassName].filter(Boolean).join(' ')}>
          <div id={listId} className={`${baseClass}__columns`} role="tree" aria-label={listAriaLabel ?? `${ariaLabel}选项列表`}>
            {columns.map((columnOptions, depth) => (
              <ul key={`column-${depth}`} className={`${baseClass}__column`} role="group" aria-label={`${ariaLabel}第${depth + 1}列`}>
                {columnOptions.map((option) => {
                  const path = [...findPathByKeys(options, activeKeys.slice(0, depth)), option]
                  const isActive = activeKeys[depth] === option.key
                  const isLeaf = !option.children?.length
                  const optionClasses = [
                    `${baseClass}__option`,
                    isActive && `${baseClass}__option--active`,
                    isLeaf && `${baseClass}__option--leaf`,
                    option.disabled && `${baseClass}__option--disabled`,
                  ]
                    .filter(Boolean)
                    .join(' ')

                  return (
                    <li key={option.key} className={`${baseClass}__option-item`}>
                      <button
                        type="button"
                        className={optionClasses}
                        role="treeitem"
                        aria-expanded={option.children?.length ? isActive : undefined}
                        aria-disabled={option.disabled || undefined}
                        disabled={option.disabled}
                        onClick={() => handleOptionClick(option, path)}
                      >
                        <span className={`${baseClass}__option-label`}>{option.label}</span>
                        {option.children?.length ? (
                          <span className={`${baseClass}__option-arrow`} aria-hidden="true">
                            <CascaderArrowRightIcon />
                          </span>
                        ) : null}
                      </button>
                    </li>
                  )
                })}
              </ul>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}
