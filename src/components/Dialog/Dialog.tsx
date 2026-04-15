import React from 'react'

export interface DialogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  open?: boolean
  inline?: boolean
  title?: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
  width?: number | string
  showClose?: boolean
  footer?: React.ReactNode | null
  cancelText?: React.ReactNode
  confirmText?: React.ReactNode
  closeAriaLabel?: string
  cancelAriaLabel?: string
  confirmAriaLabel?: string
  onClose?: (event: React.MouseEvent<HTMLButtonElement>) => void
  onCancel?: (event: React.MouseEvent<HTMLButtonElement>) => void
  onConfirm?: (event: React.MouseEvent<HTMLButtonElement>) => void
}

const CloseIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 3L9 9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    <path d="M9 3L3 9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
  </svg>
)

const normalizeWidth = (width?: number | string) => {
  if (width === undefined) {
    return '480px'
  }

  return typeof width === 'number' ? `${width}px` : width
}

export const Dialog: React.FC<DialogProps> = ({
  open = true,
  inline = false,
  title,
  description,
  children,
  width,
  showClose = true,
  footer,
  cancelText = '取消',
  confirmText = '确定',
  closeAriaLabel = '关闭对话框',
  cancelAriaLabel = '取消',
  confirmAriaLabel = '确定',
  className = '',
  style,
  onClose,
  onCancel,
  onConfirm,
  ...rest
}) => {
  const titleId = React.useId()
  const descriptionId = React.useId()

  if (!open) {
    return null
  }

  const resolvedFooter = footer === undefined
    ? (
        <>
          <button
            type="button"
            className="o2-dialog__action o2-dialog__action--secondary"
            aria-label={cancelAriaLabel}
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className="o2-dialog__action o2-dialog__action--primary"
            aria-label={confirmAriaLabel}
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </>
      )
    : footer

  return (
    <div className={['o2-dialog', inline && 'o2-dialog--inline', className].filter(Boolean).join(' ')} {...rest}>
      {!inline ? <div className="o2-dialog__backdrop" aria-hidden="true" /> : null}
      <section
        className="o2-dialog__panel"
        role="dialog"
        aria-modal={inline ? undefined : true}
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        style={{ ...style, '--o2-dialog-width': normalizeWidth(width) } as React.CSSProperties}
      >
        <header className="o2-dialog__header">
          {title ? <h3 id={titleId} className="o2-dialog__title">{title}</h3> : <span className="o2-dialog__title" />}
          {showClose ? (
            <button
              type="button"
              className="o2-dialog__close"
              aria-label={closeAriaLabel}
              onClick={(event) => {
                event.stopPropagation()
                onClose?.(event)
              }}
            >
              <CloseIcon />
            </button>
          ) : null}
        </header>

        <div className="o2-dialog__body">
          {description ? <p id={descriptionId} className="o2-dialog__description">{description}</p> : null}
          {children}
        </div>

        {resolvedFooter !== null ? <footer className="o2-dialog__footer">{resolvedFooter}</footer> : null}
      </section>
    </div>
  )
}
