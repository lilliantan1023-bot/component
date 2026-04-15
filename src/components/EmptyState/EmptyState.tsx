import React from 'react'

const defaultEmptyStateAsset = new URL('../../../空状态.svg', import.meta.url).href

export type EmptyStateAlign = 'center' | 'left'
export type EmptyStateSize = 'medium' | 'large'

export interface EmptyStateProps {
  title?: React.ReactNode
  description?: React.ReactNode
  illustration?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  footer?: React.ReactNode
  align?: EmptyStateAlign
  size?: EmptyStateSize
  className?: string
  assetSrc?: string
  alt?: string
  onPrimaryActionClick?: () => void
  primaryActionAriaLabel?: string
}

const DefaultEmptyStateIllustration = () => (
  <svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="121" cy="140" rx="68" ry="10" fill="#E8ECF6" />
    <circle cx="180" cy="34" r="7" fill="#E8EEFF" />
    <circle cx="46" cy="44" r="5" fill="#F2F5FF" />
    <path d="M59 34L62 37L67 31" stroke="#A3AEFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M183 57L186 60L191 54" stroke="#A3AEFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="70" y="32" width="100" height="90" rx="18" fill="url(#empty-state-panel-bg)" />
    <rect x="80" y="44" width="80" height="12" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
    <rect x="80" y="63" width="56" height="8" rx="4" fill="#DCE3FF" />
    <rect x="80" y="76" width="64" height="8" rx="4" fill="#E9EEFF" />
    <rect x="80" y="89" width="44" height="8" rx="4" fill="#DCE3FF" />
    <rect x="79" y="104" width="62" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.86" />
    <g filter="url(#empty-state-card-shadow)">
      <rect x="50" y="56" width="56" height="44" rx="12" fill="#FFFFFF" />
      <path d="M50 68H106V88C106 94.627 100.627 100 94 100H62C55.373 100 50 94.627 50 88V68Z" fill="#F6F8FF" />
      <path d="M60 68L65.906 60.618C67.425 58.719 69.724 57.613 72.155 57.613H81.2C83.688 57.613 86.036 58.771 87.552 60.747L92.938 68H60Z" fill="#DCE3FF" />
      <rect x="61" y="76" width="21" height="5" rx="2.5" fill="#B3BDFE" />
    </g>
    <g filter="url(#empty-state-magnifier-shadow)">
      <circle cx="155" cy="88" r="19" fill="#FFFFFF" />
      <circle cx="155" cy="88" r="12.5" stroke="#4750FF" strokeWidth="3" />
      <path d="M165.5 98.5L175 108" stroke="#4750FF" strokeWidth="3" strokeLinecap="round" />
    </g>
    <defs>
      <linearGradient id="empty-state-panel-bg" x1="120" y1="32" x2="120" y2="122" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F4F7FF" />
        <stop offset="1" stopColor="#E9EEFF" />
      </linearGradient>
      <filter id="empty-state-card-shadow" x="40" y="49" width="66" height="61" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
        <feOffset dy="2" />
        <feGaussianBlur stdDeviation="5" />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.270588 0 0 0 0 0.317647 0 0 0 0 1 0 0 0 0.16 0" />
        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_1" />
        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_1" result="shape" />
      </filter>
      <filter id="empty-state-magnifier-shadow" x="126" y="63" width="58" height="58" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
        <feOffset dy="4" />
        <feGaussianBlur stdDeviation="5" />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.270588 0 0 0 0 0.317647 0 0 0 0 1 0 0 0 0.14 0" />
        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_1" />
        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_1" result="shape" />
      </filter>
    </defs>
  </svg>
)

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  illustration,
  primaryAction,
  secondaryAction,
  footer,
  align = 'center',
  size = 'large',
  className = '',
  assetSrc = defaultEmptyStateAsset,
  alt = '空状态',
  onPrimaryActionClick,
  primaryActionAriaLabel = '空状态主操作',
}) => {
  const hasActions = Boolean(primaryAction || secondaryAction)
  const hasCustomContent = Boolean(title || description || illustration || primaryAction || secondaryAction || footer)

  if (!hasCustomContent) {
    return (
      <section
        className={['o2-empty-state', 'o2-empty-state--asset', className].filter(Boolean).join(' ')}
      >
        <div className="o2-empty-state__asset-shell">
          <img className="o2-empty-state__asset" src={assetSrc} alt={alt} />
          <button
            type="button"
            className="o2-empty-state__asset-action o2-empty-state__asset-action--primary"
            aria-label={primaryActionAriaLabel}
            onClick={onPrimaryActionClick}
          />
        </div>
      </section>
    )
  }

  return (
    <section
      className={[
        'o2-empty-state',
        `o2-empty-state--${align}`,
        `o2-empty-state--${size}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="o2-empty-state__visual">
        <div className="o2-empty-state__illustration">
          {illustration ?? <DefaultEmptyStateIllustration />}
        </div>
      </div>

      <div className="o2-empty-state__content">
        {title ? <div className="o2-empty-state__title">{title}</div> : null}
        {description ? <div className="o2-empty-state__description">{description}</div> : null}
      </div>

      {hasActions ? (
        <div className="o2-empty-state__actions">
          {secondaryAction ? <div className="o2-empty-state__action">{secondaryAction}</div> : null}
          {primaryAction ? <div className="o2-empty-state__action">{primaryAction}</div> : null}
        </div>
      ) : null}

      {footer ? <div className="o2-empty-state__footer">{footer}</div> : null}
    </section>
  )
}
