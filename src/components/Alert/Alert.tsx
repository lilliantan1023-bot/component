import React from 'react'

export type AlertTone = 'info' | 'success' | 'error' | 'warning'
export type AlertSize = 'compact' | 'regular'

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode
  description?: React.ReactNode
  tone?: AlertTone
  size?: AlertSize
  actionText?: React.ReactNode
  actionHref?: string
  extraText?: React.ReactNode
  closable?: boolean
  closeAriaLabel?: string
  onActionClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void
  onClose?: (event: React.MouseEvent<HTMLButtonElement>) => void
}

const AlertInfoIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="7" cy="7" r="7" fill="currentColor" />
    <path d="M7 6V9.35" stroke="#FFFFFF" strokeWidth="1.25" strokeLinecap="round" />
    <circle cx="7" cy="4.2" r="0.8" fill="#FFFFFF" />
  </svg>
)

const AlertSuccessIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="7" cy="7" r="7" fill="currentColor" />
    <path d="M4.35 7.05L6.1 8.8L9.65 5.25" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const AlertErrorIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="7" cy="7" r="7" fill="currentColor" />
    <path d="M7 4.1V7.45" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="7" cy="9.65" r="0.8" fill="#FFFFFF" />
  </svg>
)

const AlertWarningIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="7" cy="7" r="7" fill="currentColor" />
    <path d="M7 4.1V7.45" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="7" cy="9.65" r="0.8" fill="#FFFFFF" />
  </svg>
)

const AlertCloseIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 3L9 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M9 3L3 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
)

const toneIcons: Record<AlertTone, React.ReactNode> = {
  info: <AlertInfoIcon />,
  success: <AlertSuccessIcon />,
  error: <AlertErrorIcon />,
  warning: <AlertWarningIcon />,
}

const renderActionNode = (
  actionText: React.ReactNode,
  actionHref: string | undefined,
  onActionClick: AlertProps['onActionClick'],
) => {
  if (actionHref) {
    return (
      <a className="o2-alert__action-button" href={actionHref} onClick={onActionClick}>
        {actionText}
      </a>
    )
  }

  return (
    <button type="button" className="o2-alert__action-button" onClick={onActionClick}>
      {actionText}
    </button>
  )
}

export const Alert: React.FC<AlertProps> = ({
  title,
  description,
  tone = 'info',
  size = 'regular',
  actionText,
  actionHref,
  extraText,
  closable = false,
  closeAriaLabel = '关闭告警提示',
  className = '',
  onActionClick,
  onClose,
  ...rest
}) => {
  const hasAction = Boolean(actionText)

  return (
    <div
      className={[
        'o2-alert',
        `o2-alert--${tone}`,
        `o2-alert--${size}`,
        hasAction && 'o2-alert--with-action',
        closable && 'o2-alert--closable',
        extraText && 'o2-alert--with-extra',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <span className="o2-alert__icon">{toneIcons[tone]}</span>

      <div className="o2-alert__main">
        <div className="o2-alert__headline">
          {title ? <span className="o2-alert__title">{title}</span> : null}
          {size === 'compact' && hasAction ? renderActionNode(actionText, actionHref, onActionClick) : null}
        </div>
        {description ? <div className="o2-alert__description">{description}</div> : null}
        {size === 'regular' && hasAction ? <div className="o2-alert__action">{renderActionNode(actionText, actionHref, onActionClick)}</div> : null}
      </div>

      {extraText || closable ? (
        <div className="o2-alert__aside">
          {extraText ? <span className="o2-alert__extra">{extraText}</span> : null}
          {closable ? (
            <button
              type="button"
              className="o2-alert__close"
              aria-label={closeAriaLabel}
              onClick={(event) => {
                event.stopPropagation()
                onClose?.(event)
              }}
            >
              <AlertCloseIcon />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
