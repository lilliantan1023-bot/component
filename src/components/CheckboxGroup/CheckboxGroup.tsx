import React from 'react'
import { Checkbox } from '../Checkbox/Checkbox'

export interface CheckboxOption {
  value: string
  label: React.ReactNode
  disabled?: boolean
  indeterminate?: boolean
}

export interface CheckboxGroupProps {
  options: CheckboxOption[]
  values?: string[]
  defaultValues?: string[]
  onChange?: (values: string[], changedOption: CheckboxOption) => void
  className?: string
  ariaLabel?: string
  columns?: number
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  options,
  values,
  defaultValues = [],
  onChange,
  className = '',
  ariaLabel = 'Checkbox group',
  columns,
}) => {
  const isControlled = values !== undefined
  const [internalValues, setInternalValues] = React.useState<string[]>(defaultValues)
  const selectedValues = isControlled ? values : internalValues
  const selectedSet = React.useMemo(() => new Set(selectedValues), [selectedValues])
  const classes = ['o2-checkbox-group', columns ? 'o2-checkbox-group--grid' : '', className].filter(Boolean).join(' ')
  const style = columns
    ? ({ '--o2-checkbox-group-columns': String(columns) } as React.CSSProperties)
    : undefined

  const handleChange = (option: CheckboxOption, nextChecked: boolean) => {
    const nextSet = new Set(selectedSet)

    if (nextChecked) {
      nextSet.add(option.value)
    } else {
      nextSet.delete(option.value)
    }

    const nextValues = options.filter((item) => nextSet.has(item.value)).map((item) => item.value)

    if (!isControlled) {
      setInternalValues(nextValues)
    }

    onChange?.(nextValues, option)
  }

  return (
    <div className={classes} role="group" aria-label={ariaLabel} style={style}>
      {options.map((option) => (
        <Checkbox
          key={option.value}
          label={option.label}
          checked={selectedSet.has(option.value)}
          disabled={option.disabled}
          indeterminate={option.indeterminate}
          ariaLabel={typeof option.label === 'string' ? option.label : undefined}
          onChange={(nextChecked) => handleChange(option, nextChecked)}
        />
      ))}
    </div>
  )
}
