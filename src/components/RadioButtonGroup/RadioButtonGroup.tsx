import React from 'react'

export interface RadioButtonOption {
  value: string
  label: string
  icon?: React.ReactNode
  count?: number
  badge?: React.ReactNode
  disabled?: boolean
}

export type RadioButtonGroupVariant = 'outlined' | 'filled'

export interface RadioButtonGroupProps {
  options: RadioButtonOption[]
  value?: string
  defaultValue?: string
  onChange?: (option: RadioButtonOption) => void
  className?: string
  variant?: RadioButtonGroupVariant
  ariaLabel?: string
}

const getFirstEnabledValue = (options: RadioButtonOption[]) => {
  return options.find((option) => !option.disabled)?.value
}

export const RadioButtonGroup: React.FC<RadioButtonGroupProps> = ({
  options,
  value,
  defaultValue,
  onChange,
  className = '',
  variant = 'filled',
  ariaLabel = 'Radio button group',
}) => {
  const isControlled = value !== undefined
  const fallbackValue = React.useMemo(() => getFirstEnabledValue(options), [options])
  const [internalValue, setInternalValue] = React.useState<string | undefined>(() => defaultValue ?? fallbackValue)
  const selectedValue = isControlled ? value : internalValue
  const baseClass = 'o2-radio-button-group'
  const classes = [baseClass, `${baseClass}--${variant}`, className].filter(Boolean).join(' ')
  const buttonRefs = React.useRef<Record<string, HTMLButtonElement | null>>({})

  React.useEffect(() => {
    if (isControlled) {
      return
    }

    const hasSelectedValue = selectedValue !== undefined && options.some((option) => option.value === selectedValue && !option.disabled)
    if (!hasSelectedValue) {
      setInternalValue(defaultValue ?? fallbackValue)
    }
  }, [defaultValue, fallbackValue, isControlled, options, selectedValue])

  const commitSelection = React.useCallback(
    (option: RadioButtonOption) => {
      if (option.disabled) {
        return
      }

      if (!isControlled) {
        setInternalValue(option.value)
      }

      onChange?.(option)
    },
    [isControlled, onChange]
  )

  const enabledOptions = React.useMemo(() => options.filter((option) => !option.disabled), [options])
  const focusableValue = selectedValue && enabledOptions.some((option) => option.value === selectedValue)
    ? selectedValue
    : enabledOptions[0]?.value

  const selectByDirection = React.useCallback(
    (currentValue: string, direction: 'next' | 'prev' | 'first' | 'last') => {
      if (enabledOptions.length === 0) {
        return
      }

      let targetOption = enabledOptions[0]

      if (direction === 'first') {
        targetOption = enabledOptions[0]
      } else if (direction === 'last') {
        targetOption = enabledOptions[enabledOptions.length - 1]
      } else {
        const currentIndex = enabledOptions.findIndex((option) => option.value === currentValue)
        const safeIndex = currentIndex >= 0 ? currentIndex : 0
        const nextIndex = direction === 'next'
          ? (safeIndex + 1) % enabledOptions.length
          : (safeIndex - 1 + enabledOptions.length) % enabledOptions.length
        targetOption = enabledOptions[nextIndex]
      }

      commitSelection(targetOption)
      buttonRefs.current[targetOption.value]?.focus()
    },
    [commitSelection, enabledOptions]
  )

  return (
    <div className={classes} role="radiogroup" aria-label={ariaLabel}>
      <div className={`${baseClass}__group`}>
        {options.map((option) => {
          const isActive = option.value === selectedValue
          const itemClasses = [
            `${baseClass}__item`,
            isActive && `${baseClass}__item--active`,
            option.disabled && `${baseClass}__item--disabled`,
            option.icon && `${baseClass}__item--with-icon`,
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <button
              key={option.value}
              ref={(node) => {
                buttonRefs.current[option.value] = node
              }}
              type="button"
              role="radio"
              aria-checked={isActive}
              aria-disabled={option.disabled || undefined}
              disabled={option.disabled}
              tabIndex={!option.disabled && option.value === focusableValue ? 0 : -1}
              className={itemClasses}
              onClick={() => commitSelection(option)}
              onKeyDown={(event) => {
                if (option.disabled) {
                  return
                }

                if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                  event.preventDefault()
                  selectByDirection(option.value, 'next')
                }

                if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                  event.preventDefault()
                  selectByDirection(option.value, 'prev')
                }

                if (event.key === 'Home') {
                  event.preventDefault()
                  selectByDirection(option.value, 'first')
                }

                if (event.key === 'End') {
                  event.preventDefault()
                  selectByDirection(option.value, 'last')
                }

                if (event.key === ' ' || event.key === 'Enter') {
                  event.preventDefault()
                  commitSelection(option)
                }
              }}
            >
              {option.icon ? <span className={`${baseClass}__item-icon`}>{option.icon}</span> : null}
              <span className={`${baseClass}__item-label`}>{option.label}</span>
              {option.count !== undefined || option.badge ? (
                <span className={`${baseClass}__item-meta`}>
                  {option.count !== undefined ? (
                    <span className={`${baseClass}__item-count`}>{option.count}</span>
                  ) : null}
                  {option.badge ? <span className={`${baseClass}__item-badge`}>{option.badge}</span> : null}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}
