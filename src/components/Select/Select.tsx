import React, { useEffect, useId, useRef, useState } from 'react'

export type SelectSize = 'large' | 'medium' | 'small'
export type SelectStatus = 'default' | 'error'

export interface SelectOption {
  key: string
  label: React.ReactNode
  disabled?: boolean
  divider?: boolean
  withCheckbox?: boolean
  checked?: boolean
}

export interface SelectProps {
  value?: React.ReactNode
  placeholder?: React.ReactNode
  size?: SelectSize
  status?: SelectStatus
  disabled?: boolean
  open?: boolean
  defaultOpen?: boolean
  selectedKey?: string
  defaultSelectedKey?: string
  options?: SelectOption[]
  className?: string
  dropdownClassName?: string
  ariaLabel?: string
  listAriaLabel?: string
  onOpenChange?: (open: boolean) => void
  onSelect?: (option: SelectOption) => void
}

const SelectChevronDownIcon = () => (
  <svg viewBox="223 47 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M224.288 47.4697C223.995 47.1768 223.52 47.1768 223.227 47.4697C222.935 47.7626 222.935 48.2374 223.227 48.5303L227.47 52.773C227.763 53.0659 228.238 53.0659 228.531 52.773L232.773 48.5303C233.066 48.2374 233.066 47.7626 232.773 47.4697C232.481 47.1768 232.006 47.1768 231.713 47.4697L228 51.182L224.288 47.4697Z"
      fill="currentColor"
    />
  </svg>
)

const SelectChevronUpIcon = () => (
  <svg viewBox="223 47 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M224.288 52.5303C223.995 52.8232 223.52 52.8232 223.227 52.5303C222.935 52.2374 222.935 51.7626 223.227 51.4697L227.47 47.227C227.763 46.9341 228.238 46.9341 228.531 47.227L232.773 51.4697C233.066 51.7626 233.066 52.2374 232.773 52.5303C232.481 52.8232 232.006 52.8232 231.713 52.5303L228 48.818L224.288 52.5303Z"
      fill="currentColor"
    />
  </svg>
)

const SelectOptionCheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M2.25 6.2L4.7 8.55L9.75 3.45" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const hasRenderableValue = (value: React.ReactNode) => {
  return value !== undefined && value !== null && !(typeof value === 'string' && value.length === 0)
}

export const Select: React.FC<SelectProps> = ({
  value,
  placeholder = '请选择',
  size = 'large',
  status = 'default',
  disabled = false,
  open,
  defaultOpen = false,
  selectedKey,
  defaultSelectedKey,
  options = [],
  className = '',
  dropdownClassName = '',
  ariaLabel = '选择器',
  listAriaLabel,
  onOpenChange,
  onSelect,
}) => {
  const listId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const isOpenControlled = open !== undefined
  const isSelectedControlled = selectedKey !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const [internalSelectedKey, setInternalSelectedKey] = useState(defaultSelectedKey)

  useEffect(() => {
    if (disabled && !isOpenControlled) {
      setInternalOpen(false)
    }
  }, [disabled, isOpenControlled])

  const isOpen = disabled ? false : (open ?? internalOpen)
  const currentSelectedKey = selectedKey ?? internalSelectedKey
  const selectedOption = options.find((option) => option.key === currentSelectedKey)
  const displayValue = hasRenderableValue(value) ? value : selectedOption?.label
  const hasValue = hasRenderableValue(displayValue)
  const hasOptions = options.length > 0
  const baseClass = 'o2-select'
  const classes = [
    baseClass,
    `${baseClass}--${size}`,
    isOpen && `${baseClass}--open`,
    status === 'error' && `${baseClass}--error`,
    disabled && `${baseClass}--disabled`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const wrapperClasses = [
    `${baseClass}-field`,
    `${baseClass}-field--${size}`,
    isOpen && `${baseClass}-field--open`,
    disabled && `${baseClass}-field--disabled`,
  ]
    .filter(Boolean)
    .join(' ')

  const closeDropdown = () => {
    if (!isOpen) {
      return
    }

    if (!isOpenControlled) {
      setInternalOpen(false)
    }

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

    onOpenChange?.(nextOpen)
  }

  const handleSelect = (option: SelectOption) => {
    if (option.disabled) {
      return
    }

    if (!isSelectedControlled) {
      setInternalSelectedKey(option.key)
    }

    onSelect?.(option)

    if (!isOpenControlled) {
      setInternalOpen(false)
    }

    onOpenChange?.(false)
  }

  return (
    <div ref={rootRef} className={wrapperClasses}>
      <button
        type="button"
        className={classes}
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={hasOptions ? listId : undefined}
        aria-haspopup={hasOptions ? 'listbox' : undefined}
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onClick={handleToggle}
      >
        <span className={`${baseClass}__value ${!hasValue ? `${baseClass}__value--placeholder` : ''}`}>
          {hasValue ? displayValue : placeholder}
        </span>
        <span className={`${baseClass}__caret`} aria-hidden="true">
          {isOpen ? <SelectChevronUpIcon /> : <SelectChevronDownIcon />}
        </span>
      </button>

      {isOpen && hasOptions ? (
        <div className={[`${baseClass}__dropdown`, dropdownClassName].filter(Boolean).join(' ')}>
          <ul id={listId} className={`${baseClass}__options`} role="listbox" aria-label={listAriaLabel ?? `${ariaLabel}选项列表`}>
            {options.map((option) => {
              const isSelected = option.key === currentSelectedKey
              const isChecked = option.checked ?? false
              const optionClasses = [
                `${baseClass}__option`,
                isSelected && `${baseClass}__option--selected`,
                option.disabled && `${baseClass}__option--disabled`,
              ]
                .filter(Boolean)
                .join(' ')

              return (
                <li
                  key={option.key}
                  className={[
                    `${baseClass}__option-item`,
                    option.divider && `${baseClass}__option-item--with-divider`,
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={optionClasses}
                    disabled={option.disabled}
                    onClick={() => handleSelect(option)}
                  >
                    {option.withCheckbox ? (
                      <span
                        className={[
                          `${baseClass}__option-check`,
                          isChecked && `${baseClass}__option-check--checked`,
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        aria-hidden="true"
                      >
                        {isChecked ? <SelectOptionCheckIcon /> : null}
                      </span>
                    ) : null}
                    <span className={`${baseClass}__option-label`}>{option.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
