import React from 'react'

export interface CheckboxProps {
  checked?: boolean
  defaultChecked?: boolean
  indeterminate?: boolean
  disabled?: boolean
  label?: React.ReactNode
  className?: string
  name?: string
  value?: string
  ariaLabel?: string
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  defaultChecked = false,
  indeterminate = false,
  disabled = false,
  label,
  className = '',
  name,
  value,
  ariaLabel,
  onChange,
}) => {
  const isControlled = checked !== undefined
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked)
  const inputRef = React.useRef<HTMLInputElement | null>(null)
  const isChecked = isControlled ? checked : internalChecked
  const isIndeterminate = indeterminate && !isChecked
  const classes = [
    'o2-checkbox',
    isChecked && 'o2-checkbox--checked',
    isIndeterminate && 'o2-checkbox--indeterminate',
    disabled && 'o2-checkbox--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  React.useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = isIndeterminate
    }
  }, [isIndeterminate])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextChecked = event.target.checked

    if (!isControlled) {
      setInternalChecked(nextChecked)
    }

    onChange?.(nextChecked, event)
  }

  return (
    <label className={classes}>
      <input
        ref={inputRef}
        className="o2-checkbox__native"
        type="checkbox"
        checked={isChecked}
        disabled={disabled}
        name={name}
        value={value}
        aria-label={ariaLabel ?? (typeof label === 'string' ? label : 'checkbox')}
        aria-checked={isIndeterminate ? 'mixed' : isChecked}
        onChange={handleChange}
      />
      <span className="o2-checkbox__control" aria-hidden="true">
        <svg className="o2-checkbox__icon o2-checkbox__icon--check" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M2.25 6.2L4.7 8.55L9.75 3.45"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <svg className="o2-checkbox__icon o2-checkbox__icon--indeterminate" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 6H9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>
      {label ? <span className="o2-checkbox__label">{label}</span> : null}
    </label>
  )
}
