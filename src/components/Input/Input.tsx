import React from 'react'
import { Select, type SelectProps, type SelectStatus } from '../Select/Select'

export type InputSize = 'small' | 'medium' | 'large'
export type InputStatus = 'default' | 'error' | 'warning' | 'success'
export type InputAddonTone = 'default' | 'filled'
export type InputAddonAlign = 'start' | 'center'

type InputElement = HTMLInputElement | HTMLTextAreaElement
type DimensionValue = number | string

export interface InputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'size' | 'prefix' | 'onChange' | 'onFocus' | 'onBlur' | 'value' | 'defaultValue'
  > {
  size?: InputSize
  status?: InputStatus
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  errorText?: React.ReactNode
  block?: boolean
  allowClear?: boolean
  onClear?: () => void
  multiline?: boolean
  rows?: number
  resize?: React.CSSProperties['resize']
  value?: React.InputHTMLAttributes<HTMLInputElement>['value']
  defaultValue?: React.InputHTMLAttributes<HTMLInputElement>['defaultValue']
  onChange?: React.ChangeEventHandler<InputElement>
  onFocus?: React.FocusEventHandler<InputElement>
  onBlur?: React.FocusEventHandler<InputElement>
}

export interface InputAddonProps extends React.HTMLAttributes<HTMLSpanElement> {
  caret?: boolean
  width?: DimensionValue
  tone?: InputAddonTone
  align?: InputAddonAlign
  selected?: boolean
}

export interface InputSelectProps extends Omit<SelectProps, 'size' | 'status' | 'className'> {
  width?: DimensionValue
  size?: InputSize
  status?: InputStatus
  className?: string
  selectClassName?: string
  style?: React.CSSProperties
}

export interface InputGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  children: React.ReactElement<InputProps>
  size?: InputSize
  status?: InputStatus
  disabled?: boolean
  block?: boolean
  before?: React.ReactNode
  after?: React.ReactNode
  inputWidth?: DimensionValue
}

const normalizeInputValue = (value: React.InputHTMLAttributes<HTMLInputElement>['value'] | undefined) => {
  if (typeof value === 'number') {
    return String(value)
  }

  if (typeof value === 'string') {
    return value
  }

  if (Array.isArray(value)) {
    return value.join(',')
  }

  return ''
}

const formatDimensionValue = (value?: DimensionValue) => {
  if (typeof value === 'number') {
    return `${value}px`
  }

  return value
}

const normalizeSelectStatus = (status: InputStatus): SelectStatus => {
  return status === 'error' ? 'error' : 'default'
}

const InputAddonCaretIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const InputAddon = React.forwardRef<HTMLSpanElement, InputAddonProps>(
  (
    { caret = false, width, tone = 'default', align = 'start', selected = false, className = '', style, children, ...restProps },
    ref,
  ) => {
    const addonClasses = [
      'o2-input-group__addon',
      `o2-input-group__addon--${tone}`,
      `o2-input-group__addon--${align}`,
      selected && 'o2-input-group__addon--selected',
      className,
    ]
      .filter(Boolean)
      .join(' ')

    const addonStyle = {
      ...style,
      ...(width !== undefined
        ? {
            width: formatDimensionValue(width),
            minWidth: formatDimensionValue(width),
          }
        : null),
    }

    return (
      <span {...restProps} ref={ref} className={addonClasses} style={addonStyle}>
        <span className="o2-input-group__addon-label">{children}</span>
        {caret ? (
          <span className="o2-input-group__addon-caret">
            <InputAddonCaretIcon />
          </span>
        ) : null}
      </span>
    )
  },
)

export const InputSelect: React.FC<InputSelectProps> = ({
  width,
  size = 'medium',
  status = 'default',
  className = '',
  selectClassName = '',
  style,
  ...selectProps
}) => {
  const selectFieldClasses = ['o2-input-group__select-field', className].filter(Boolean).join(' ')
  const selectFieldStyle = {
    ...style,
    ...(width !== undefined
      ? {
          width: formatDimensionValue(width),
          minWidth: formatDimensionValue(width),
        }
      : null),
  } as React.CSSProperties

  return (
    <div className={selectFieldClasses} style={selectFieldStyle}>
      <Select
        {...selectProps}
        size={size}
        status={normalizeSelectStatus(status)}
        className={['o2-input-group__select', selectClassName].filter(Boolean).join(' ')}
      />
    </div>
  )
}

export const Input = React.forwardRef<InputElement, InputProps>(
  (
    {
      size = 'medium',
      status = 'default',
      prefix,
      suffix,
      errorText,
      block = false,
      allowClear = false,
      onClear,
      className = '',
      style,
      value,
      defaultValue,
      disabled,
      multiline = false,
      rows = 2,
      resize = 'both',
      onChange,
      onFocus,
      onBlur,
      type = 'text',
      ...restProps
    },
    ref,
  ) => {
    const inputRef = React.useRef<InputElement>(null)
    const [focused, setFocused] = React.useState(false)
    const isControlled = value !== undefined
    const [uncontrolledValue, setUncontrolledValue] = React.useState(() => normalizeInputValue(defaultValue))

    React.useImperativeHandle(ref, () => inputRef.current as InputElement)

    const currentValue = isControlled ? normalizeInputValue(value) : uncontrolledValue
    const showClear = allowClear && currentValue.length > 0 && !disabled && !multiline
    const baseClass = 'o2-input'

    const fieldClasses = [
      `${baseClass}__field`,
      multiline && `${baseClass}__field--multiline`,
      block && `${baseClass}__field--block`,
    ]
      .filter(Boolean)
      .join(' ')

    const wrapperClasses = [
      `${baseClass}__wrapper`,
      `${baseClass}__wrapper--${size}`,
      `${baseClass}__wrapper--${status}`,
      multiline && `${baseClass}__wrapper--multiline`,
      block && `${baseClass}__wrapper--block`,
      focused && `${baseClass}__wrapper--focused`,
      disabled && `${baseClass}__wrapper--disabled`,
      prefix && `${baseClass}__wrapper--with-prefix`,
      (suffix || showClear) && `${baseClass}__wrapper--with-suffix`,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    const controlClasses = [baseClass, multiline && `${baseClass}--multiline`]
      .filter(Boolean)
      .join(' ')

    const handleChange = (event: React.ChangeEvent<InputElement>) => {
      if (!isControlled) {
        setUncontrolledValue(event.target.value)
      }

      onChange?.(event)
    }

    const emitInputChange = (nextValue: string) => {
      const element = inputRef.current

      if (!element) {
        onChange?.({ target: { value: nextValue } } as React.ChangeEvent<InputElement>)
        return
      }

      const prototype = element instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
      const valueSetter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set

      valueSetter?.call(element, nextValue)
      element.dispatchEvent(new Event('input', { bubbles: true }))
    }

    const handleClear = () => {
      if (!isControlled) {
        setUncontrolledValue('')
      }

      onClear?.()
      emitInputChange('')
      inputRef.current?.focus()
    }

    const sharedControlProps = {
      disabled,
      onChange: handleChange,
      onFocus: (event: React.FocusEvent<InputElement>) => {
        setFocused(true)
        onFocus?.(event)
      },
      onBlur: (event: React.FocusEvent<InputElement>) => {
        setFocused(false)
        onBlur?.(event)
      },
    }

    return (
      <div className={fieldClasses}>
        <div className={wrapperClasses}>
          {prefix ? <span className={`${baseClass}__prefix`}>{prefix}</span> : null}
          {multiline ? (
            <textarea
              {...(restProps as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
              {...sharedControlProps}
              ref={inputRef as React.RefObject<HTMLTextAreaElement>}
              className={controlClasses}
              value={currentValue}
              rows={rows}
              style={{ ...style, resize }}
            />
          ) : (
            <input
              {...(restProps as React.InputHTMLAttributes<HTMLInputElement>)}
              {...sharedControlProps}
              ref={inputRef as React.RefObject<HTMLInputElement>}
              type={type}
              className={controlClasses}
              value={currentValue}
              style={style}
            />
          )}
          {showClear ? (
            <button
              type="button"
              className={`${baseClass}__clear`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={handleClear}
              aria-label="清空输入内容"
            >
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M5 5L11 11" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
                <path d="M11 5L5 11" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
              </svg>
            </button>
          ) : null}
          {suffix ? <span className={`${baseClass}__suffix`}>{suffix}</span> : null}
        </div>
        {errorText ? <div className={`${baseClass}__error-text`}>{errorText}</div> : null}
      </div>
    )
  },
)

export const InputGroup = React.forwardRef<HTMLDivElement, InputGroupProps>(
  ({ children, size = 'medium', status = 'default', disabled = false, block = false, before, after, inputWidth, className = '', style, ...restProps }, ref) => {
    const control = React.Children.only(children) as React.ReactElement<InputProps>

    const groupClasses = [
      'o2-input-group',
      `o2-input-group--${size}`,
      `o2-input-group--${status}`,
      before && 'o2-input-group--with-before',
      after && 'o2-input-group--with-after',
      block && 'o2-input-group--block',
      disabled && 'o2-input-group--disabled',
      className,
    ]
      .filter(Boolean)
      .join(' ')

    const groupStyle = {
      ...style,
      ...(inputWidth !== undefined
        ? {
            ['--o2-input-group-input-width' as string]: formatDimensionValue(inputWidth),
          }
        : null),
    } as React.CSSProperties

    const renderAddon = (node: React.ReactNode, position: 'before' | 'after') => {
      if (!node) {
        return null
      }

      if (React.isValidElement<InputSelectProps>(node) && node.type === InputSelect) {
        return React.cloneElement(node, {
          size: node.props.size ?? size,
          status: node.props.status ?? status,
          disabled: node.props.disabled ?? disabled,
          className: [node.props.className, `o2-input-group__select-field--${position}`].filter(Boolean).join(' '),
        })
      }

      if (React.isValidElement<{ className?: string }>(node)) {
        return React.cloneElement(node, {
          className: [node.props.className, `o2-input-group__addon--${position}`].filter(Boolean).join(' '),
        })
      }

      return <span className={`o2-input-group__addon o2-input-group__addon--${position}`}>{node}</span>
    }

    return (
      <div {...restProps} ref={ref} className={groupClasses} style={groupStyle}>
        {renderAddon(before, 'before')}
        {React.cloneElement(control, {
          size: control.props.size ?? size,
          status: control.props.status ?? status,
          disabled: control.props.disabled ?? disabled,
          block: true,
          className: [control.props.className, 'o2-input-group__control'].filter(Boolean).join(' '),
        })}
        {renderAddon(after, 'after')}
      </div>
    )
  },
)

InputAddon.displayName = 'InputAddon'
InputSelect.displayName = 'InputSelect'
Input.displayName = 'Input'
InputGroup.displayName = 'InputGroup'
