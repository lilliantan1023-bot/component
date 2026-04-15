import React from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
export type ButtonTheme = 'blue' | 'white' | 'gray' | 'danger'
export type ButtonSize = 'xsmall' | 'small' | 'medium' | 'large'
export type ButtonShape = 'square' | 'rounded'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  theme?: ButtonTheme
  size?: ButtonSize
  shape?: ButtonShape
  loading?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  block?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      theme = 'blue',
      size = 'medium',
      shape = 'rounded',
      loading = false,
      icon,
      iconPosition = 'left',
      block = false,
      children,
      disabled,
      className = '',
      ...restProps
    },
    ref
  ) => {
    const baseClass = 'o2-button'
    const hasChildren = React.Children.count(children) > 0
    const isIconOnly = Boolean(icon) && !hasChildren
    const isDisabled = disabled || loading

    const classes = [
      baseClass,
      `${baseClass}--${variant}`,
      `${baseClass}--${theme}`,
      `${baseClass}--${size}`,
      `${baseClass}--${shape}`,
      block && `${baseClass}--block`,
      loading && `${baseClass}--loading`,
      isIconOnly && `${baseClass}--icon-only`,
      icon && hasChildren && `${baseClass}--with-icon`,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <button ref={ref} type={restProps.type ?? 'button'} className={classes} disabled={isDisabled} {...restProps}>
        {loading && <span className={`${baseClass}__loading-spinner`} aria-hidden="true" />}
        {icon && iconPosition === 'left' && <span className={`${baseClass}__icon ${baseClass}__icon--left`}>{icon}</span>}
        {hasChildren && <span className={`${baseClass}__content`}>{children}</span>}
        {icon && iconPosition === 'right' && <span className={`${baseClass}__icon ${baseClass}__icon--right`}>{icon}</span>}
      </button>
    )
  }
)

Button.displayName = 'Button'

export interface ButtonGroupProps {
  size?: ButtonSize
  block?: boolean
  children: React.ReactNode
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({ size = 'medium', block = false, children }) => {
  const baseClass = 'o2-button-group'
  const classes = [baseClass, size && `${baseClass}--${size}`, block && `${baseClass}--block`]
    .filter(Boolean)
    .join(' ')

  return <div className={classes}>{children}</div>
}
