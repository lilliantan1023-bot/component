import React, { useEffect, useRef, useState } from 'react'

export type TooltipPlacement = 'top' | 'right' | 'bottom' | 'left'

export interface TooltipProps {
  content: React.ReactNode
  children?: React.ReactNode
  placement?: TooltipPlacement
  open?: boolean
  defaultOpen?: boolean
  disabled?: boolean
  className?: string
  contentClassName?: string
  maxWidth?: number | string
  iconButtonAriaLabel?: string
  onOpenChange?: (open: boolean) => void
}

const TooltipInfoIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.25" />
    <path d="M8 7V10.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    <circle cx="8" cy="5.15" r="0.8" fill="currentColor" />
  </svg>
)

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  placement = 'top',
  open,
  defaultOpen = false,
  disabled = false,
  className = '',
  contentClassName = '',
  maxWidth,
  iconButtonAriaLabel = '查看提示',
  onOpenChange,
}) => {
  const rootRef = useRef<HTMLSpanElement>(null)
  const isControlled = open !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isOpen = disabled ? false : (open ?? internalOpen)

  const setOpen = (nextOpen: boolean) => {
    if (disabled) {
      return
    }

    if (!isControlled) {
      setInternalOpen(nextOpen)
    }

    onOpenChange?.(nextOpen)
  }

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <span
      ref={rootRef}
      className={[
        'o2-tooltip',
        `o2-tooltip--${placement}`,
        isOpen && 'o2-tooltip--open',
        disabled && 'o2-tooltip--disabled',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocusCapture={() => setOpen(true)}
      onBlurCapture={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) {
          setOpen(false)
        }
      }}
    >
      <span className="o2-tooltip__trigger">
        {children ?? (
          <button type="button" className="o2-tooltip__icon-button" aria-label={iconButtonAriaLabel}>
            <span className="o2-tooltip__icon">
              <TooltipInfoIcon />
            </span>
          </button>
        )}
      </span>

      {isOpen ? (
        <span
          role="tooltip"
          className={['o2-tooltip__content', `o2-tooltip__content--${placement}`, contentClassName].filter(Boolean).join(' ')}
          style={maxWidth !== undefined ? { maxWidth } : undefined}
        >
          <span className="o2-tooltip__text">{content}</span>
        </span>
      ) : null}
    </span>
  )
}
