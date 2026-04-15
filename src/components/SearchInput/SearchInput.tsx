import React from 'react'

export type SearchInputVariant = 'outline' | 'underline'
export type SearchInputIconPosition = 'start' | 'end'

export interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  variant?: SearchInputVariant
  iconPosition?: SearchInputIconPosition
  block?: boolean
}

const SearchIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.6" />
    <path d="M10.6 10.6L13.2 13.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ variant = 'outline', iconPosition = 'start', block = false, className = '', disabled, ...restProps }, ref) => {
    const baseClass = 'o2-search-input'
    const wrapperClasses = [
      `${baseClass}__wrapper`,
      `${baseClass}__wrapper--${variant}`,
      `${baseClass}__wrapper--icon-${iconPosition}`,
      block && `${baseClass}__wrapper--block`,
      disabled && `${baseClass}__wrapper--disabled`,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <label className={wrapperClasses}>
        {iconPosition === 'start' ? <span className={`${baseClass}__icon`}><SearchIcon /></span> : null}
        <input ref={ref} type="search" className={baseClass} disabled={disabled} {...restProps} />
        {iconPosition === 'end' ? <span className={`${baseClass}__icon`}><SearchIcon /></span> : null}
      </label>
    )
  },
)

SearchInput.displayName = 'SearchInput'
