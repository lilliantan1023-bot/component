import React, { useEffect, useId, useMemo, useRef, useState } from 'react'

export type DatePickerSize = 'large' | 'medium' | 'small'
export type DatePickerStatus = 'default' | 'error'

interface DatePickerBaseProps {
  placeholder?: React.ReactNode
  size?: DatePickerSize
  status?: DatePickerStatus
  disabled?: boolean
  open?: boolean
  defaultOpen?: boolean
  className?: string
  dropdownClassName?: string
  ariaLabel?: string
  calendarAriaLabel?: string
  onOpenChange?: (open: boolean) => void
}

export interface DatePickerProps extends DatePickerBaseProps {
  selectedDate?: Date | null
  defaultSelectedDate?: Date | null
  onSelect?: (date: Date) => void
}

export interface YearPickerProps extends DatePickerBaseProps {
  selectedYear?: Date | null
  defaultSelectedYear?: Date | null
  onSelect?: (date: Date) => void
}

export interface MonthPickerProps extends DatePickerBaseProps {
  selectedMonth?: Date | null
  defaultSelectedMonth?: Date | null
  onSelect?: (date: Date) => void
}

export interface DateRangeValue {
  startDate: Date | null
  endDate: Date | null
}

export interface DateRangePickerProps extends Omit<DatePickerBaseProps, 'placeholder'> {
  startPlaceholder?: React.ReactNode
  endPlaceholder?: React.ReactNode
  startDate?: Date | null
  endDate?: Date | null
  defaultStartDate?: Date | null
  defaultEndDate?: Date | null
  onSelect?: (value: DateRangeValue) => void
}

const calendarWeekdays = ['日', '一', '二', '三', '四', '五', '六']
const calendarMonths = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']

const padDateValue = (value: number) => String(value).padStart(2, '0')

const getDateKey = (date: Date) => {
  return `${date.getFullYear()}-${padDateValue(date.getMonth() + 1)}-${padDateValue(date.getDate())}`
}

const getDateTimeValue = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
}

const getMonthKey = (date: Date) => {
  return `${date.getFullYear()}-${padDateValue(date.getMonth() + 1)}`
}

const isSameDate = (left: Date | null, right: Date | null) => {
  return Boolean(left && right && getDateKey(left) === getDateKey(right))
}

const isSameMonth = (left: Date | null, right: Date | null) => {
  return Boolean(left && right && getMonthKey(left) === getMonthKey(right))
}

const isSameYear = (left: Date | null, right: Date | null) => {
  return Boolean(left && right && left.getFullYear() === right.getFullYear())
}

const isDateInRange = (date: Date, startDate: Date | null, endDate: Date | null) => {
  if (!startDate || !endDate) {
    return false
  }

  const currentTime = getDateTimeValue(date)
  const startTime = getDateTimeValue(startDate)
  const endTime = getDateTimeValue(endDate)

  return currentTime > startTime && currentTime < endTime
}

const formatDateDisplay = (date: Date | null) => {
  return date ? getDateKey(date) : ''
}

const formatMonthDisplay = (date: Date | null) => {
  return date ? `${date.getFullYear()}-${padDateValue(date.getMonth() + 1)}` : ''
}

const formatYearDisplay = (date: Date | null) => {
  return date ? `${date.getFullYear()}年` : ''
}

const formatCalendarMonth = (date: Date) => {
  return `${date.getFullYear()}年${padDateValue(date.getMonth() + 1)}月`
}

const getMonthAnchor = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

const addMonths = (date: Date, offset: number) => {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1)
}

const getCalendarMonthLabel = (date: Date) => {
  return `${date.getMonth() + 1}月`
}

const getCalendarYearLabel = (date: Date) => {
  return `${date.getFullYear()}`
}

const getYearBlockStart = (year: number) => {
  return Math.floor(year / 12) * 12
}

const createCalendarDays = (visibleMonth: Date) => {
  const monthStart = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1)
  const calendarStart = new Date(monthStart)

  calendarStart.setDate(1 - monthStart.getDay())

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(calendarStart)
    date.setDate(calendarStart.getDate() + index)

    return {
      key: getDateKey(date),
      value: date,
      outsideMonth: date.getMonth() !== visibleMonth.getMonth(),
    }
  })
}

const createMonthOptions = (visibleYear: number) => {
  return calendarMonths.map((label, monthIndex) => ({
    key: `${visibleYear}-${monthIndex}`,
    label,
    value: new Date(visibleYear, monthIndex, 1),
  }))
}

const createYearOptions = (visibleStartYear: number) => {
  return Array.from({ length: 12 }, (_, index) => {
    const year = visibleStartYear + index

    return {
      key: String(year),
      label: `${year}年`,
      value: new Date(year, 0, 1),
    }
  })
}

const useDismissableLayer = (rootRef: React.RefObject<HTMLDivElement | null>, isOpen: boolean, onClose: () => void) => {
  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        onClose()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, rootRef])
}

const useOverlayOpenState = (
  open: boolean | undefined,
  defaultOpen: boolean,
  disabled: boolean,
  onOpenChange?: (open: boolean) => void,
) => {
  const isOpenControlled = open !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)

  useEffect(() => {
    if (disabled && !isOpenControlled) {
      setInternalOpen(false)
    }
  }, [disabled, isOpenControlled])

  const isOpen = disabled ? false : (open ?? internalOpen)

  const setOpen = (nextOpen: boolean) => {
    if (!isOpenControlled) {
      setInternalOpen(nextOpen)
    }

    onOpenChange?.(nextOpen)
  }

  return { isOpen, isOpenControlled, setOpen }
}

const useControllableSelection = <T,>(controlledValue: T | undefined, defaultValue: T) => {
  const isControlled = controlledValue !== undefined
  const [internalValue, setInternalValue] = useState(defaultValue)
  const currentValue = controlledValue ?? internalValue

  const setValue = (nextValue: T) => {
    if (!isControlled) {
      setInternalValue(nextValue)
    }
  }

  return { currentValue, isControlled, setValue }
}

const DatePickerChevronDownIcon = () => (
  <svg viewBox="223 47 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M224.288 47.4697C223.995 47.1768 223.52 47.1768 223.227 47.4697C222.935 47.7626 222.935 48.2374 223.227 48.5303L227.47 52.773C227.763 53.0659 228.238 53.0659 228.531 52.773L232.773 48.5303C233.066 48.2374 233.066 47.7626 232.773 47.4697C232.481 47.1768 232.006 47.1768 231.713 47.4697L228 51.182L224.288 47.4697Z"
      fill="currentColor"
    />
  </svg>
)

const DatePickerChevronUpIcon = () => (
  <svg viewBox="223 47 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M224.288 52.5303C223.995 52.8232 223.52 52.8232 223.227 52.5303C222.935 52.2374 222.935 51.7626 223.227 51.4697L227.47 47.227C227.763 46.9341 228.238 46.9341 228.531 47.227L232.773 51.4697C233.066 51.7626 233.066 52.2374 232.773 52.5303C232.481 52.8232 232.006 52.8232 231.713 52.5303L228 48.818L224.288 52.5303Z"
      fill="currentColor"
    />
  </svg>
)

const DatePickerCalendarIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="2.5" y="3.5" width="11" height="10" rx="2" stroke="currentColor" strokeWidth="1.25" />
    <path d="M5.25 2.75V4.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    <path d="M10.75 2.75V4.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    <path d="M2.75 6.5H13.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
  </svg>
)

const DatePickerArrowLeftIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M7.5 2.25L3.75 6L7.5 9.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const DatePickerArrowRightIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4.5 2.25L8.25 6L4.5 9.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const renderCaretIcon = (isOpen: boolean) => {
  return isOpen ? <DatePickerChevronUpIcon /> : <DatePickerChevronDownIcon />
}

export const DatePicker: React.FC<DatePickerProps> = ({
  placeholder = '请选择日期',
  size = 'large',
  status = 'default',
  disabled = false,
  open,
  defaultOpen = false,
  selectedDate,
  defaultSelectedDate = null,
  className = '',
  dropdownClassName = '',
  ariaLabel = '日期选择器',
  calendarAriaLabel,
  onOpenChange,
  onSelect,
}) => {
  const calendarId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const { currentValue: currentSelectedDate, setValue: setCurrentSelectedDate } = useControllableSelection(selectedDate, defaultSelectedDate)
  const { isOpen, setOpen } = useOverlayOpenState(open, defaultOpen, disabled, onOpenChange)
  const [visibleMonth, setVisibleMonth] = useState(() => getMonthAnchor(currentSelectedDate ?? new Date()))
  const calendarDays = useMemo(() => createCalendarDays(visibleMonth), [visibleMonth])
  const displayValue = formatDateDisplay(currentSelectedDate)
  const hasValue = displayValue.length > 0
  const baseClass = 'o2-date-picker'

  useEffect(() => {
    const baseDate = currentSelectedDate ?? new Date()
    setVisibleMonth(getMonthAnchor(baseDate))
  }, [currentSelectedDate])

  useDismissableLayer(rootRef, isOpen, () => setOpen(false))

  const handleDateSelect = (date: Date) => {
    setCurrentSelectedDate(date)
    onSelect?.(date)
    setOpen(false)
  }

  return (
    <div ref={rootRef} className={[`${baseClass}-field`, `${baseClass}-field--${size}`, isOpen && `${baseClass}-field--open`, disabled && `${baseClass}-field--disabled`].filter(Boolean).join(' ')}>
      <button
        type="button"
        className={[baseClass, `${baseClass}--${size}`, isOpen && `${baseClass}--open`, status === 'error' && `${baseClass}--error`, disabled && `${baseClass}--disabled`, className].filter(Boolean).join(' ')}
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={calendarId}
        aria-haspopup="dialog"
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onClick={() => setOpen(!isOpen)}
      >
        <span className={`${baseClass}__value ${!hasValue ? `${baseClass}__value--placeholder` : ''}`}>
          {hasValue ? displayValue : placeholder}
        </span>
        <span className={`${baseClass}__icon`} aria-hidden="true">
          <DatePickerCalendarIcon />
        </span>
        <span className={`${baseClass}__caret`} aria-hidden="true">
          {renderCaretIcon(isOpen)}
        </span>
      </button>

      {isOpen ? (
        <div id={calendarId} className={[`${baseClass}__dropdown`, dropdownClassName].filter(Boolean).join(' ')} role="dialog" aria-label={calendarAriaLabel ?? `${ariaLabel}日历面板`}>
          <div className={`${baseClass}__panel-header`}>
            <button
              type="button"
              className={`${baseClass}__panel-nav`}
              aria-label="查看上个月"
              onClick={() => setVisibleMonth((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1))}
            >
              <DatePickerArrowLeftIcon />
            </button>
            <strong className={`${baseClass}__panel-title`}>{formatCalendarMonth(visibleMonth)}</strong>
            <button
              type="button"
              className={`${baseClass}__panel-nav`}
              aria-label="查看下个月"
              onClick={() => setVisibleMonth((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1))}
            >
              <DatePickerArrowRightIcon />
            </button>
          </div>

          <div className={`${baseClass}__weekdays`}>
            {calendarWeekdays.map((weekday) => (
              <span key={weekday} className={`${baseClass}__weekday`}>
                {weekday}
              </span>
            ))}
          </div>

          <div className={`${baseClass}__days`}>
            {calendarDays.map(({ key, value, outsideMonth }) => {
              const isSelected = isSameDate(value, currentSelectedDate)

              return (
                <button
                  key={key}
                  type="button"
                  className={[`${baseClass}__day`, outsideMonth && `${baseClass}__day--muted`, isSelected && `${baseClass}__day--selected`].filter(Boolean).join(' ')}
                  onClick={() => handleDateSelect(value)}
                >
                  {value.getDate()}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export const YearPicker: React.FC<YearPickerProps> = ({
  placeholder = '请选择年份',
  size = 'large',
  status = 'default',
  disabled = false,
  open,
  defaultOpen = false,
  selectedYear,
  defaultSelectedYear = null,
  className = '',
  dropdownClassName = '',
  ariaLabel = '年份选择器',
  calendarAriaLabel,
  onOpenChange,
  onSelect,
}) => {
  const calendarId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const { currentValue: currentSelectedYear, setValue: setCurrentSelectedYear } = useControllableSelection(selectedYear, defaultSelectedYear)
  const { isOpen, setOpen } = useOverlayOpenState(open, defaultOpen, disabled, onOpenChange)
  const [visibleStartYear, setVisibleStartYear] = useState(() => getYearBlockStart((currentSelectedYear ?? new Date()).getFullYear()))
  const yearOptions = useMemo(() => createYearOptions(visibleStartYear), [visibleStartYear])
  const displayValue = formatYearDisplay(currentSelectedYear)
  const hasValue = displayValue.length > 0
  const baseClass = 'o2-date-picker'

  useEffect(() => {
    setVisibleStartYear(getYearBlockStart((currentSelectedYear ?? new Date()).getFullYear()))
  }, [currentSelectedYear])

  useDismissableLayer(rootRef, isOpen, () => setOpen(false))

  const handleYearSelect = (date: Date) => {
    const baseDate = currentSelectedYear ?? new Date()
    const nextDate = new Date(date.getFullYear(), baseDate.getMonth(), 1)

    setCurrentSelectedYear(nextDate)
    onSelect?.(nextDate)
    setOpen(false)
  }

  return (
    <div ref={rootRef} className={[`${baseClass}-field`, `${baseClass}-field--${size}`, isOpen && `${baseClass}-field--open`, disabled && `${baseClass}-field--disabled`].filter(Boolean).join(' ')}>
      <button
        type="button"
        className={[baseClass, `${baseClass}--${size}`, isOpen && `${baseClass}--open`, status === 'error' && `${baseClass}--error`, disabled && `${baseClass}--disabled`, className].filter(Boolean).join(' ')}
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={calendarId}
        aria-haspopup="dialog"
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onClick={() => setOpen(!isOpen)}
      >
        <span className={`${baseClass}__value ${!hasValue ? `${baseClass}__value--placeholder` : ''}`}>
          {hasValue ? displayValue : placeholder}
        </span>
        <span className={`${baseClass}__icon`} aria-hidden="true">
          <DatePickerCalendarIcon />
        </span>
        <span className={`${baseClass}__caret`} aria-hidden="true">
          {renderCaretIcon(isOpen)}
        </span>
      </button>

      {isOpen ? (
        <div id={calendarId} className={[`${baseClass}__dropdown`, `${baseClass}__dropdown--option-grid`, dropdownClassName].filter(Boolean).join(' ')} role="dialog" aria-label={calendarAriaLabel ?? `${ariaLabel}面板`}>
          <div className={`${baseClass}__panel-header`}>
            <button
              type="button"
              className={`${baseClass}__panel-nav`}
              aria-label="查看上一组年份"
              onClick={() => setVisibleStartYear((current) => current - 12)}
            >
              <DatePickerArrowLeftIcon />
            </button>
            <strong className={`${baseClass}__panel-title`}>{`${visibleStartYear}年 - ${visibleStartYear + 11}年`}</strong>
            <button
              type="button"
              className={`${baseClass}__panel-nav`}
              aria-label="查看下一组年份"
              onClick={() => setVisibleStartYear((current) => current + 12)}
            >
              <DatePickerArrowRightIcon />
            </button>
          </div>

          <div className={`${baseClass}__option-grid`}>
            {yearOptions.map((option) => (
              <button
                key={option.key}
                type="button"
                className={[`${baseClass}__option-cell`, isSameYear(option.value, currentSelectedYear) && `${baseClass}__option-cell--selected`].filter(Boolean).join(' ')}
                onClick={() => handleYearSelect(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export const MonthPicker: React.FC<MonthPickerProps> = ({
  placeholder = '请选择月份',
  size = 'large',
  status = 'default',
  disabled = false,
  open,
  defaultOpen = false,
  selectedMonth,
  defaultSelectedMonth = null,
  className = '',
  dropdownClassName = '',
  ariaLabel = '月份选择器',
  calendarAriaLabel,
  onOpenChange,
  onSelect,
}) => {
  const calendarId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const { currentValue: currentSelectedMonth, setValue: setCurrentSelectedMonth } = useControllableSelection(selectedMonth, defaultSelectedMonth)
  const { isOpen, setOpen } = useOverlayOpenState(open, defaultOpen, disabled, onOpenChange)
  const [visibleYear, setVisibleYear] = useState(() => (currentSelectedMonth ?? new Date()).getFullYear())
  const monthOptions = useMemo(() => createMonthOptions(visibleYear), [visibleYear])
  const displayValue = formatMonthDisplay(currentSelectedMonth)
  const hasValue = displayValue.length > 0
  const baseClass = 'o2-date-picker'

  useEffect(() => {
    setVisibleYear((currentSelectedMonth ?? new Date()).getFullYear())
  }, [currentSelectedMonth])

  useDismissableLayer(rootRef, isOpen, () => setOpen(false))

  const handleMonthSelect = (date: Date) => {
    setCurrentSelectedMonth(date)
    onSelect?.(date)
    setOpen(false)
  }

  return (
    <div ref={rootRef} className={[`${baseClass}-field`, `${baseClass}-field--${size}`, isOpen && `${baseClass}-field--open`, disabled && `${baseClass}-field--disabled`].filter(Boolean).join(' ')}>
      <button
        type="button"
        className={[baseClass, `${baseClass}--${size}`, isOpen && `${baseClass}--open`, status === 'error' && `${baseClass}--error`, disabled && `${baseClass}--disabled`, className].filter(Boolean).join(' ')}
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={calendarId}
        aria-haspopup="dialog"
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onClick={() => setOpen(!isOpen)}
      >
        <span className={`${baseClass}__value ${!hasValue ? `${baseClass}__value--placeholder` : ''}`}>
          {hasValue ? displayValue : placeholder}
        </span>
        <span className={`${baseClass}__icon`} aria-hidden="true">
          <DatePickerCalendarIcon />
        </span>
        <span className={`${baseClass}__caret`} aria-hidden="true">
          {renderCaretIcon(isOpen)}
        </span>
      </button>

      {isOpen ? (
        <div id={calendarId} className={[`${baseClass}__dropdown`, `${baseClass}__dropdown--option-grid`, dropdownClassName].filter(Boolean).join(' ')} role="dialog" aria-label={calendarAriaLabel ?? `${ariaLabel}面板`}>
          <div className={`${baseClass}__panel-header`}>
            <button
              type="button"
              className={`${baseClass}__panel-nav`}
              aria-label="查看上一年"
              onClick={() => setVisibleYear((current) => current - 1)}
            >
              <DatePickerArrowLeftIcon />
            </button>
            <strong className={`${baseClass}__panel-title`}>{`${visibleYear}年`}</strong>
            <button
              type="button"
              className={`${baseClass}__panel-nav`}
              aria-label="查看下一年"
              onClick={() => setVisibleYear((current) => current + 1)}
            >
              <DatePickerArrowRightIcon />
            </button>
          </div>

          <div className={`${baseClass}__option-grid`}>
            {monthOptions.map((option) => (
              <button
                key={option.key}
                type="button"
                className={[`${baseClass}__option-cell`, isSameMonth(option.value, currentSelectedMonth) && `${baseClass}__option-cell--selected`].filter(Boolean).join(' ')}
                onClick={() => handleMonthSelect(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  startPlaceholder = '开始日期',
  endPlaceholder = '结束日期',
  size = 'large',
  status = 'default',
  disabled = false,
  open,
  defaultOpen = false,
  startDate,
  endDate,
  defaultStartDate = null,
  defaultEndDate = null,
  className = '',
  dropdownClassName = '',
  ariaLabel = '期间选择器',
  calendarAriaLabel,
  onOpenChange,
  onSelect,
}) => {
  const calendarId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const isRangeControlled = startDate !== undefined || endDate !== undefined
  const [internalRange, setInternalRange] = useState<DateRangeValue>({
    startDate: defaultStartDate,
    endDate: defaultEndDate,
  })
  const { isOpen, setOpen } = useOverlayOpenState(open, defaultOpen, disabled, onOpenChange)

  const currentRange = {
    startDate: startDate ?? internalRange.startDate,
    endDate: endDate ?? internalRange.endDate,
  }

  const [visibleMonth, setVisibleMonth] = useState(() => getMonthAnchor(currentRange.startDate ?? new Date()))
  const rightVisibleMonth = useMemo(() => addMonths(visibleMonth, 1), [visibleMonth])
  const baseClass = 'o2-date-picker'

  useEffect(() => {
    setVisibleMonth(getMonthAnchor(currentRange.startDate ?? new Date()))
  }, [currentRange.startDate])

  useDismissableLayer(rootRef, isOpen, () => setOpen(false))

  const commitRange = (nextRange: DateRangeValue, shouldClose: boolean) => {
    if (!isRangeControlled) {
      setInternalRange(nextRange)
    }

    onSelect?.(nextRange)

    if (shouldClose) {
      setOpen(false)
    }
  }

  const handleDateSelect = (date: Date) => {
    if (!currentRange.startDate || currentRange.endDate) {
      commitRange({ startDate: date, endDate: null }, false)
      return
    }

    const startTime = getDateTimeValue(currentRange.startDate)
    const nextTime = getDateTimeValue(date)

    if (nextTime < startTime) {
      commitRange({ startDate: date, endDate: currentRange.startDate }, true)
      return
    }

    commitRange({ startDate: currentRange.startDate, endDate: date }, true)
  }

  const renderRangeCalendar = (panelMonth: Date, panelLabel: string) => {
    const calendarDays = createCalendarDays(panelMonth)

    return (
      <section className={`${baseClass}__range-calendar`} aria-label={panelLabel}>
        <header className={`${baseClass}__range-panel-header`}>
          <div className={`${baseClass}__range-panel-controls`}>
            <span className={`${baseClass}__range-select`}>
              <span>{getCalendarMonthLabel(panelMonth)}</span>
              <span className={`${baseClass}__range-select-caret`} aria-hidden="true">
                {renderCaretIcon(false)}
              </span>
            </span>
            <span className={`${baseClass}__range-select`}>
              <span>{getCalendarYearLabel(panelMonth)}</span>
              <span className={`${baseClass}__range-select-caret`} aria-hidden="true">
                {renderCaretIcon(false)}
              </span>
            </span>
          </div>

          <div className={`${baseClass}__range-nav`}>
            <button
              type="button"
              className={`${baseClass}__range-nav-button`}
              aria-label="查看上个月"
              onClick={() => setVisibleMonth((current) => addMonths(current, -1))}
            >
              <DatePickerArrowLeftIcon />
            </button>
            <button
              type="button"
              className={`${baseClass}__range-nav-button ${baseClass}__range-nav-button--today`}
              aria-label="回到本月"
              onClick={() => setVisibleMonth(getMonthAnchor(new Date()))}
            >
              <span className={`${baseClass}__range-nav-dot`} />
            </button>
            <button
              type="button"
              className={`${baseClass}__range-nav-button`}
              aria-label="查看下个月"
              onClick={() => setVisibleMonth((current) => addMonths(current, 1))}
            >
              <DatePickerArrowRightIcon />
            </button>
          </div>
        </header>

        <div className={`${baseClass}__weekdays`}>
          {calendarWeekdays.map((weekday) => (
            <span key={`${panelLabel}-${weekday}`} className={`${baseClass}__weekday`}>
              {weekday}
            </span>
          ))}
        </div>

        <div className={`${baseClass}__days`}>
          {calendarDays.map(({ key, value, outsideMonth }) => {
            const isStart = isSameDate(value, currentRange.startDate)
            const isEnd = isSameDate(value, currentRange.endDate)
            const isSelected = isStart || isEnd
            const inRange = isDateInRange(value, currentRange.startDate, currentRange.endDate)

            return (
              <button
                key={`${panelLabel}-${key}`}
                type="button"
                className={[
                  `${baseClass}__day`,
                  outsideMonth && `${baseClass}__day--muted`,
                  inRange && `${baseClass}__day--range`,
                  isSelected && `${baseClass}__day--selected`,
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => handleDateSelect(value)}
              >
                {value.getDate()}
              </button>
            )
          })}
        </div>
      </section>
    )
  }

  return (
    <div ref={rootRef} className={[`${baseClass}-field`, `${baseClass}-field--${size}`, `${baseClass}-field--range`, isOpen && `${baseClass}-field--open`, disabled && `${baseClass}-field--disabled`].filter(Boolean).join(' ')}>
      <button
        type="button"
        className={[baseClass, `${baseClass}--${size}`, `${baseClass}--range`, isOpen && `${baseClass}--open`, status === 'error' && `${baseClass}--error`, disabled && `${baseClass}--disabled`, className].filter(Boolean).join(' ')}
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={calendarId}
        aria-haspopup="dialog"
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onClick={() => setOpen(!isOpen)}
      >
        <span className={`${baseClass}__range-trigger`}>
          <span className={[`${baseClass}__range-value`, !currentRange.startDate && `${baseClass}__range-value--placeholder`].filter(Boolean).join(' ')}>
            {currentRange.startDate ? formatDateDisplay(currentRange.startDate) : startPlaceholder}
          </span>
          <span className={`${baseClass}__range-separator-mark`} aria-hidden="true">～</span>
          <span className={[`${baseClass}__range-value`, !currentRange.endDate && `${baseClass}__range-value--placeholder`].filter(Boolean).join(' ')}>
            {currentRange.endDate ? formatDateDisplay(currentRange.endDate) : endPlaceholder}
          </span>
        </span>
        <span className={`${baseClass}__icon`} aria-hidden="true">
          <DatePickerCalendarIcon />
        </span>
      </button>

      {isOpen ? (
        <div id={calendarId} className={[`${baseClass}__dropdown`, `${baseClass}__dropdown--range`, dropdownClassName].filter(Boolean).join(' ')} role="dialog" aria-label={calendarAriaLabel ?? `${ariaLabel}日历面板`}>
          <div className={`${baseClass}__range-calendars`}>
            {renderRangeCalendar(visibleMonth, `${getCalendarYearLabel(visibleMonth)}年${getCalendarMonthLabel(visibleMonth)}`)}
            {renderRangeCalendar(rightVisibleMonth, `${getCalendarYearLabel(rightVisibleMonth)}年${getCalendarMonthLabel(rightVisibleMonth)}`)}
          </div>
        </div>
      ) : null}
    </div>
  )
}
