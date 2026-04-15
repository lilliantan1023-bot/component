import React from 'react'

export type GlobalNoticeTone = 'error' | 'warning' | 'success' | 'info' | 'loading'

export interface GlobalNoticeProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: GlobalNoticeTone
  message: React.ReactNode
  closable?: boolean
  width?: number | string
  closeAriaLabel?: string
  onClose?: (event: React.MouseEvent<HTMLButtonElement>) => void
}

const ErrorIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="7" cy="7" r="7" fill="currentColor" />
    <path d="M7 4.5V7.45" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="7" cy="9.5" r="0.75" fill="#FFFFFF" />
  </svg>
)

const WarningIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="7" cy="7" r="7" fill="currentColor" />
    <path d="M7 4.5V7.45" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="7" cy="9.5" r="0.75" fill="#FFFFFF" />
  </svg>
)

const SuccessIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="7" cy="7" r="7" fill="currentColor" />
    <path d="M4.3 7.05L6.08 8.82L9.72 5.18" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const InfoIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="7" cy="7" r="7" fill="currentColor" />
    <path d="M7 6.05V9.05" stroke="#FFFFFF" strokeWidth="1.25" strokeLinecap="round" />
    <circle cx="7" cy="4.25" r="0.75" fill="#FFFFFF" />
  </svg>
)

const LoadingIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M7 1.5C9.69442 1.5 11.9658 3.31839 12.6529 5.79412" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M12.5 7C12.5 10.0376 10.0376 12.5 7 12.5C4.76924 12.5 2.84868 11.1717 1.9788 9.26203" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.28" />
  </svg>
)

const CloseIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 3L9 9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    <path d="M9 3L3 9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
  </svg>
)

const toneIcons: Record<GlobalNoticeTone, React.ReactNode> = {
  error: <ErrorIcon />,
  warning: <WarningIcon />,
  success: <SuccessIcon />,
  info: <InfoIcon />,
  loading: <LoadingIcon />,
}

const normalizeWidth = (width: number | string | undefined, closable: boolean) => {
  const resolvedWidth = width ?? (closable ? 238 : 202)
  return typeof resolvedWidth === 'number' ? `${resolvedWidth}px` : resolvedWidth
}

export const GlobalNotice: React.FC<GlobalNoticeProps> = ({
  tone = 'info',
  message,
  closable = false,
  width,
  closeAriaLabel = '关闭全局提醒',
  className = '',
  style,
  onClose,
  ...rest
}) => {
  return (
    <div
      className={['o2-global-notice', `o2-global-notice--${tone}`, closable && 'o2-global-notice--closable', className]
        .filter(Boolean)
        .join(' ')}
      style={{ ...style, '--o2-global-notice-width': normalizeWidth(width, closable) } as React.CSSProperties}
      {...rest}
    >
      <span className="o2-global-notice__icon">{toneIcons[tone]}</span>
      <span className="o2-global-notice__message">{message}</span>
      {closable ? (
        <button
          type="button"
          className="o2-global-notice__close"
          aria-label={closeAriaLabel}
          onClick={(event) => {
            event.stopPropagation()
            onClose?.(event)
          }}
        >
          <CloseIcon />
        </button>
      ) : null}
    </div>
  )
}
