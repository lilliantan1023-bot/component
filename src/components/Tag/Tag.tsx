import React from 'react'

export type TagVariant = 'solid' | 'outline'
export type TagTone = 'neutral' | 'blue' | 'green' | 'yellow' | 'red'
export type TagSize = 'large' | 'medium' | 'small' | 'xsmall'

export interface TagProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  children?: React.ReactNode
  variant?: TagVariant
  tone?: TagTone
  size?: TagSize
  icon?: React.ReactNode
  closable?: boolean
  onClose?: (event: React.MouseEvent<HTMLButtonElement>) => void
  closeAriaLabel?: string
}

const TagCloseIcon = () => (
  <svg viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M1.25 1.25L6.75 6.75" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M6.75 1.25L1.25 6.75" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
)

export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(function Tag(
  {
    children,
    variant = 'solid',
    tone = 'neutral',
    size = 'large',
    icon,
    closable = false,
    onClose,
    closeAriaLabel = '移除标签',
    className = '',
    onClick,
    ...rest
  },
  ref,
) {
  return (
    <span
      ref={ref}
      className={[
        'o2-tag',
        `o2-tag--${variant}`,
        `o2-tag--${tone}`,
        `o2-tag--${size}`,
        icon && 'o2-tag--with-icon',
        closable && 'o2-tag--closable',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      {...rest}
    >
      {icon ? <span className="o2-tag__icon">{icon}</span> : null}
      {children ? <span className="o2-tag__label">{children}</span> : null}
      {closable ? (
        <button
          type="button"
          className="o2-tag__close"
          aria-label={closeAriaLabel}
          onClick={(event) => {
            event.stopPropagation()
            onClose?.(event)
          }}
        >
          <span className="o2-tag__close-icon">
            <TagCloseIcon />
          </span>
        </button>
      ) : null}
    </span>
  )
})
