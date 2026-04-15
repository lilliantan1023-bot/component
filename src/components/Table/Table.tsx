import React, { useEffect, useMemo, useState } from 'react'

export type TableAlign = 'left' | 'center' | 'right'
export type TablePaginationItem = number | 'ellipsis'
export type TableStatusTone = 'error' | 'success' | 'warning' | 'info' | 'neutral'
export type TableRowIndicatorType = 'expand' | 'checkbox' | 'radio'

export interface TableColumn<Row extends Record<string, unknown>> {
  key: string
  title: React.ReactNode
  width?: number | string
  align?: TableAlign
  className?: string
  headerClassName?: string
  render?: (row: Row, rowIndex: number) => React.ReactNode
}

export interface TablePaginationProps {
  total?: number
  pageSize?: number
  totalPages?: number
  currentPage?: number
  defaultCurrentPage?: number
  pageItems?: readonly TablePaginationItem[]
  summaryText?: React.ReactNode
  pageSizeText?: React.ReactNode
  jumpLabel?: React.ReactNode
  jumpValue?: string | number
  jumpSuffixText?: React.ReactNode
  showQuickJumper?: boolean
  onPageChange?: (page: number) => void
  onJump?: (page: number) => void
}

export interface TableProps<Row extends Record<string, unknown>> extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  columns: Array<TableColumn<Row>>
  data: Row[]
  rowKey?: keyof Row | ((row: Row, rowIndex: number) => string | number)
  width?: number | string
  ariaLabel?: string
  emptyText?: React.ReactNode
  pagination?: TablePaginationProps
}

export interface TableStatusProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode
  tone?: TableStatusTone
}

export interface TableRowIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  type: TableRowIndicatorType
  checked?: boolean
  expanded?: boolean
}

const ChevronDownIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 4.75L6 7.75L9 4.75" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ChevronLeftIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M7.5 3L4.5 6L7.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ChevronRightIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4.5 3L7.5 6L4.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const clampPage = (page: number, totalPages: number) => {
  if (!Number.isFinite(page)) {
    return 1
  }

  return Math.min(Math.max(Math.trunc(page), 1), Math.max(totalPages, 1))
}

const createPageItems = (currentPage: number, totalPages: number): TablePaginationItem[] => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, 'ellipsis', totalPages]
  }

  if (currentPage >= totalPages - 3) {
    return [1, 'ellipsis', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
  }

  return [1, 'ellipsis', currentPage - 1, currentPage, currentPage + 1, 'ellipsis', totalPages]
}

const normalizeWidth = (width?: number | string) => {
  if (width === undefined) {
    return undefined
  }

  return typeof width === 'number' ? `${width}px` : width
}

export function TableStatus({ children, tone = 'error', className = '', ...rest }: TableStatusProps) {
  return (
    <span className={['o2-table-status', `o2-table-status--${tone}`, className].filter(Boolean).join(' ')} {...rest}>
      <span className="o2-table-status__dot" aria-hidden="true" />
      <span className="o2-table-status__label">{children}</span>
    </span>
  )
}

export function TableRowIndicator({ type, checked = false, expanded = false, className = '', ...rest }: TableRowIndicatorProps) {
  return (
    <span
      className={[
        'o2-table-row-indicator',
        `o2-table-row-indicator--${type}`,
        checked && 'o2-table-row-indicator--checked',
        expanded && 'o2-table-row-indicator--expanded',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
      {...rest}
    >
      {type === 'expand' ? (
        <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 6H9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          {!expanded ? <path d="M6 3V9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /> : null}
        </svg>
      ) : null}
      {type === 'checkbox' && checked ? (
        <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 6.2L5.2 8.4L9 4.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
      {type === 'radio' && checked ? <span className="o2-table-row-indicator__radio-dot" /> : null}
    </span>
  )
}

export function Table<Row extends Record<string, unknown>>({
  columns,
  data,
  rowKey,
  width = 1199,
  ariaLabel = '表格',
  emptyText = '暂无数据',
  className = '',
  pagination,
  style,
  ...rest
}: TableProps<Row>) {
  const resolvedPageSize = Math.max(pagination?.pageSize ?? data.length ?? 1, 1)
  const resolvedTotal = Math.max(pagination?.total ?? data.length, 0)
  const resolvedTotalPages = Math.max(
    pagination?.totalPages ?? Math.ceil((resolvedTotal || data.length || 1) / resolvedPageSize),
    1,
  )

  const [internalPage, setInternalPage] = useState(clampPage(pagination?.defaultCurrentPage ?? 1, resolvedTotalPages))
  const currentPage = clampPage(pagination?.currentPage ?? internalPage, resolvedTotalPages)
  const [jumpInputValue, setJumpInputValue] = useState(String(pagination?.jumpValue ?? currentPage))

  useEffect(() => {
    if (pagination?.currentPage === undefined) {
      setInternalPage((previous) => clampPage(previous, resolvedTotalPages))
    }
  }, [pagination?.currentPage, resolvedTotalPages])

  useEffect(() => {
    setJumpInputValue(String(pagination?.jumpValue ?? currentPage))
  }, [pagination?.jumpValue, currentPage])

  const rows = useMemo(() => {
    if (!pagination) {
      return data
    }

    const startIndex = (currentPage - 1) * resolvedPageSize
    return data.slice(startIndex, startIndex + resolvedPageSize)
  }, [currentPage, data, pagination, resolvedPageSize])

  const pageItems = useMemo(
    () => pagination?.pageItems ?? createPageItems(currentPage, resolvedTotalPages),
    [currentPage, pagination?.pageItems, resolvedTotalPages],
  )

  const handlePageChange = (nextPage: number) => {
    const clampedPage = clampPage(nextPage, resolvedTotalPages)

    if (pagination?.currentPage === undefined) {
      setInternalPage(clampedPage)
    }

    pagination?.onPageChange?.(clampedPage)
  }

  const handleJump = () => {
    const nextPage = clampPage(Number(jumpInputValue), resolvedTotalPages)
    setJumpInputValue(String(nextPage))
    handlePageChange(nextPage)
    pagination?.onJump?.(nextPage)
  }

  const resolveKey = (row: Row, rowIndex: number) => {
    if (typeof rowKey === 'function') {
      return String(rowKey(row, rowIndex))
    }

    if (rowKey) {
      return String(row[rowKey])
    }

    const fallbackKey = (row as { key?: string | number }).key
    return String(fallbackKey ?? rowIndex)
  }

  const summaryText = pagination?.summaryText ?? `共${resolvedTotal}条数据`
  const pageSizeText = pagination?.pageSizeText ?? `${resolvedPageSize}条/页`
  const jumpLabel = pagination?.jumpLabel ?? '跳至'
  const jumpSuffixText = pagination?.jumpSuffixText ?? `/${resolvedTotalPages}页`

  return (
    <div
      className={['o2-table-frame', className].filter(Boolean).join(' ')}
      style={{
        ...style,
        '--o2-table-width': normalizeWidth(width),
      } as React.CSSProperties}
      {...rest}
    >
      <div className="o2-table-frame__scroll">
        <div className="o2-table-frame__inner">
          <table className="o2-table" aria-label={ariaLabel}>
            <colgroup>
              {columns.map((column) => (
                <col key={`col-${column.key}`} style={column.width !== undefined ? { width: normalizeWidth(column.width) } : undefined} />
              ))}
            </colgroup>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th
                    key={`head-${column.key}`}
                    className={[
                      'o2-table__head-cell',
                      column.align && `o2-table__cell--align-${column.align}`,
                      column.headerClassName,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    scope="col"
                  >
                    {column.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length ? (
                rows.map((row, rowIndex) => (
                  <tr key={resolveKey(row, rowIndex)} className="o2-table__row">
                    {columns.map((column) => (
                      <td
                        key={`${resolveKey(row, rowIndex)}-${column.key}`}
                        className={[
                          'o2-table__body-cell',
                          column.align && `o2-table__cell--align-${column.align}`,
                          column.className,
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        {column.render ? column.render(row, rowIndex) : (row[column.key] as React.ReactNode)}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="o2-table__empty" colSpan={columns.length}>
                    {emptyText}
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {pagination ? (
            <div className="o2-table__footer">
              <span className="o2-table__summary">{summaryText}</span>
              <button type="button" className="o2-table__page-size" aria-label="每页条数">
                <span>{pageSizeText}</span>
                <span className="o2-table__page-size-icon">
                  <ChevronDownIcon />
                </span>
              </button>

              <div className="o2-table__pager" aria-label="分页导航">
                <button
                  type="button"
                  className="o2-table__pager-arrow"
                  aria-label="上一页"
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  <ChevronLeftIcon />
                </button>

                {pageItems.map((item, index) =>
                  item === 'ellipsis' ? (
                    <span key={`ellipsis-${index}`} className="o2-table__pager-ellipsis" aria-hidden="true">
                      ...
                    </span>
                  ) : (
                    <button
                      key={`page-${item}`}
                      type="button"
                      className={['o2-table__pager-button', item === currentPage && 'o2-table__pager-button--active']
                        .filter(Boolean)
                        .join(' ')}
                      aria-current={item === currentPage ? 'page' : undefined}
                      onClick={() => handlePageChange(item)}
                    >
                      {item}
                    </button>
                  ),
                )}

                <button
                  type="button"
                  className="o2-table__pager-arrow"
                  aria-label="下一页"
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  <ChevronRightIcon />
                </button>
              </div>

              {pagination.showQuickJumper === false ? null : (
                <label className="o2-table__quick-jump">
                  <span>{jumpLabel}</span>
                  <input
                    className="o2-table__quick-jump-input"
                    inputMode="numeric"
                    value={jumpInputValue}
                    onBlur={handleJump}
                    onChange={(event) => setJumpInputValue(event.target.value.replace(/[^0-9]/g, ''))}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        handleJump()
                      }
                    }}
                    aria-label="跳转页码"
                  />
                  <span>{jumpSuffixText}</span>
                </label>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
