import React, { useState } from 'react'
import { Button } from '../Button/Button'
import { Select, type SelectOption } from '../Select/Select'
import { Table, type TableColumn, type TablePaginationProps } from '../Table/Table'
import { Tabs, type TabsItem } from '../Tabs/Tabs'

export interface O2AppLayoutProps {
  children?: React.ReactNode
  className?: string
  tabs?: TabsItem[]
  filters?: React.ReactNode
  activeTopKey?: string
  defaultActiveTopKey?: string
  activeSideKey?: string
  defaultActiveSideKey?: string
  activeTabKey?: string
  defaultActiveTabKey?: string
  onTopItemChange?: (key: string) => void
  onSideItemChange?: (key: string) => void
  onTabChange?: (item: TabsItem) => void
}

type AppLayoutNavItem = {
  key: string
  label: string
  icon: React.ReactNode
}

type AppLayoutSideItem = {
  key: string
  label?: string
  icon: React.ReactNode
}

type AppLayoutTableRow = {
  key: string
  date: string
  media: string
  platform: string
  impressionA: string
  impressionB: string
  clickA: string
  clickB: string
  install: string
}

const DEFAULT_TOP_KEY = 'workbench'
const DEFAULT_SIDE_KEY = 'media'
const DEFAULT_TAB_KEY = 'planning'

const BrandMark = () => (
  <svg viewBox="15 12 34 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M37.32 34.041V30.46C36 33.13 33.5 35.69 29.75 35.69C24.84 35.69 20.849 31.69 20.849 26.76C20.849 21.84 24.84 17.84 29.75 17.84C33.5 17.84 36 20.4 37.32 23.061V19.514C39.049 21.084 40.139 24.24 40.139 26.76C40.139 29.28 39.049 32.472 37.32 34.041ZM48.46 26.76C48.46 24.76 47.53 22.88 46.45 21.25L46.57 25.17C45.88 25.17 46.16 24.101 45.549 22.15C44.269 18.09 41.2 14.62 37.32 12.97V15.351C36.309 13.83 33.126 12 29.75 12C21.61 12 15 18.61 15 26.76C15 34.91 21.61 41.52 29.75 41.52C33.181 41.52 36.309 39.69 37.32 38.17V40.55C41.2 38.9 44.269 35.44 45.549 31.38C46.16 29.42 45.877 28.351 46.57 28.351L46.45 32.27C47.53 30.641 48.46 28.76 48.46 26.76Z"
      fill="currentColor"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M49.5004 39.3949L48.4194 40.4759H44.1094L47.6234 36.9609C48.0484 36.5559 48.2294 36.2349 48.2294 35.8929C48.2294 35.4009 47.8964 35.0839 47.3784 35.0839C46.7764 35.0839 46.4324 35.4289 46.4324 36.0279V36.0879H45.1514V36.0279C45.1514 34.8359 46.0804 34.0039 47.4144 34.0039C48.7024 34.0039 49.5034 34.7279 49.5034 35.8929C49.5034 36.5199 49.1914 37.1319 48.5794 37.7089L46.7794 39.3949H49.5004Z"
      fill="currentColor"
    />
  </svg>
)

const WorkbenchIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3.25" y="4.25" width="13.5" height="10.5" rx="2.25" stroke="currentColor" strokeWidth="1.5" />
    <path d="M6.5 8H13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M6.5 11.25H10.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="14" cy="11.25" r="1" fill="currentColor" />
  </svg>
)

const BriefcaseIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M7.5 5V4.25C7.5 3.83579 7.83579 3.5 8.25 3.5H11.75C12.1642 3.5 12.5 3.83579 12.5 4.25V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="3" y="5" width="14" height="10.5" rx="2.25" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 8.75C5.032 9.638 7.365 10.082 10 10.082C12.635 10.082 14.968 9.638 17 8.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const DatabaseIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="10" cy="5" rx="5.75" ry="2.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M4.25 5V9.25C4.25 10.631 6.825 11.75 10 11.75C13.175 11.75 15.75 10.631 15.75 9.25V5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M4.25 9.25V13.5C4.25 14.881 6.825 16 10 16C13.175 16 15.75 14.881 15.75 13.5V9.25" stroke="currentColor" strokeWidth="1.5" />
  </svg>
)

const CreativeIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3" y="4" width="14" height="11.5" rx="2.25" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 8L12 10.5L8 13V8Z" fill="currentColor" />
  </svg>
)

const MediaIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="10" cy="10" r="5.75" stroke="currentColor" strokeWidth="1.5" />
    <path d="M14 6C11.731 6 9.9 7.831 9.9 10.1C9.9 12.369 8.069 14.2 5.8 14.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const GridIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3" y="3" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
    <rect x="12" y="3" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
    <rect x="3" y="12" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
    <rect x="12" y="12" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
  </svg>
)

const CardIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3" y="4.5" width="14" height="11" rx="2.25" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 8.25H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M6.25 12H9.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const ToolboxIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M6 6V5.25C6 4.55964 6.55964 4 7.25 4H12.75C13.4404 4 14 4.55964 14 5.25V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="3" y="6" width="14" height="9.75" rx="2.25" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 10H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const DownloadIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M8 3.5V9.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    <path d="M5.75 7.75L8 10L10.25 7.75" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4.25 11.5H11.75" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
  </svg>
)

const BellIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M5.5 11.25H10.5C10.96 11.25 11.25 10.96 11.25 10.5V7.75C11.25 5.95 9.8 4.5 8 4.5C6.2 4.5 4.75 5.95 4.75 7.75V10.5C4.75 10.96 5.04 11.25 5.5 11.25Z" stroke="currentColor" strokeWidth="1.25" />
    <path d="M6.5 12.25C6.75 12.82 7.28 13.2 8 13.2C8.72 13.2 9.25 12.82 9.5 12.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
  </svg>
)

const HelpIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.25" />
    <path d="M6.9 6.45C6.9 5.78 7.42 5.25 8.16 5.25C8.94 5.25 9.45 5.72 9.45 6.35C9.45 6.94 9.16 7.26 8.58 7.63C8.16 7.9 7.9 8.19 7.9 8.75V9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    <circle cx="7.95" cy="11.2" r="0.7" fill="currentColor" />
  </svg>
)

const SideAccountIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.6" />
    <path d="M6.75 18.25C6.75 15.9028 9.1005 14 12 14C14.8995 14 17.25 15.9028 17.25 18.25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

const SideMediaIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4.5" width="16" height="15" rx="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 9H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 12.5H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 16H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="17" cy="16" r="1.6" fill="currentColor" />
  </svg>
)

const SideChannelIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="6.25" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="6.25" cy="16.25" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="17.75" cy="16.25" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10.9 8.35L7.45 13.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M13.1 8.35L16.55 13.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const SideSettlementIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3.75" y="6" width="16.5" height="12" rx="3.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8.25 12H15.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M9 9L6.75 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M15 9L17.25 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const LinkIcon = () => (
  <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M7.03 10.97L10.97 7.03" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M6.375 12.75H5.625C4.174 12.75 3 11.576 3 10.125C3 8.674 4.174 7.5 5.625 7.5H6.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M11.25 10.5H12.375C13.826 10.5 15 9.326 15 7.875C15 6.424 13.826 5.25 12.375 5.25H11.625" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const CardLinkIcon = () => (
  <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="3.75" width="10" height="10.5" rx="2.25" stroke="currentColor" strokeWidth="1.4" />
    <path d="M7 9H11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

const SortIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4 2.75V9.25" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M7.5 3.5L9 5L10.5 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const topItems: AppLayoutNavItem[] = [
  { key: 'workbench', label: '工作台', icon: <WorkbenchIcon /> },
  { key: 'delivery-tools', label: '投放工具', icon: <BriefcaseIcon /> },
  { key: 'data-center', label: '数据中心', icon: <DatabaseIcon /> },
  { key: 'creative-center', label: '素材中心', icon: <CreativeIcon /> },
  { key: 'media-center', label: '媒体中心', icon: <MediaIcon /> },
  { key: 'app-center', label: '应用中心', icon: <GridIcon /> },
  { key: 'settlement-center', label: '结算中心', icon: <CardIcon /> },
  { key: 'toolbox', label: '工具箱', icon: <ToolboxIcon /> },
]

const sideItems: AppLayoutSideItem[] = [
  { key: 'account', label: '账户管理', icon: <SideAccountIcon /> },
  { key: 'media', label: '媒体列表', icon: <SideMediaIcon /> },
  { key: 'channel', label: '渠道号…', icon: <SideChannelIcon /> },
  { key: 'settlement', label: '结算管理', icon: <SideSettlementIcon /> },
]

const footerItems: AppLayoutSideItem[] = [
  { key: 'link', icon: <LinkIcon /> },
  { key: 'doc', icon: <CardLinkIcon /> },
]

const defaultTabs: TabsItem[] = [
  { key: 'planning', label: '素材规划' },
  { key: 'production', label: '素材制作' },
]

const defaultRows: AppLayoutTableRow[] = [
  { key: '1', date: '2024.04.12', media: 'AMS(广点通)', platform: 'iOS', impressionA: '10,000', impressionB: '10,000', clickA: '10,000', clickB: '10,000', install: '10,000' },
  { key: '2', date: '2024.04.12', media: '巨量引擎(头条系)', platform: '安卓', impressionA: '10,000', impressionB: '10,000', clickA: '10,000', clickB: '10,000', install: '10,000' },
  { key: '3', date: '2024.04.12', media: 'AMS(广点通)', platform: 'iOS', impressionA: '10,000', impressionB: '10,000', clickA: '10,000', clickB: '10,000', install: '10,000' },
  { key: '4', date: '2024.04.12', media: '巨量引擎(头条系)', platform: '安卓', impressionA: '10,000', impressionB: '10,000', clickA: '10,000', clickB: '10,000', install: '10,000' },
  { key: '5', date: '2024.04.12', media: 'AMS(广点通)', platform: 'iOS', impressionA: '10,000', impressionB: '10,000', clickA: '10,000', clickB: '10,000', install: '10,000' },
  { key: '6', date: '2024.04.12', media: '巨量引擎(头条系)', platform: '安卓', impressionA: '10,000', impressionB: '10,000', clickA: '10,000', clickB: '10,000', install: '10,000' },
  { key: '7', date: '2024.04.12', media: 'AMS(广点通)', platform: 'iOS', impressionA: '10,000', impressionB: '10,000', clickA: '10,000', clickB: '10,000', install: '10,000' },
  { key: '8', date: '2024.04.12', media: '巨量引擎(头条系)', platform: '安卓', impressionA: '10,000', impressionB: '10,000', clickA: '10,000', clickB: '10,000', install: '10,000' },
  { key: '9', date: '2024.04.12', media: 'AMS(广点通)', platform: 'iOS', impressionA: '10,000', impressionB: '10,000', clickA: '10,000', clickB: '10,000', install: '10,000' },
]

const HeaderLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <span className="o2-app-layout__table-header-label">
      <span>{children}</span>
      <span className="o2-app-layout__table-header-sort">
        <SortIcon />
      </span>
    </span>
  )
}

const defaultColumns: TableColumn<AppLayoutTableRow>[] = [
  { key: 'date', title: <HeaderLabel>时间</HeaderLabel>, width: '16%', render: (row) => row.date },
  { key: 'media', title: <HeaderLabel>一级媒体</HeaderLabel>, width: '19%', render: (row) => row.media },
  { key: 'platform', title: <HeaderLabel>平台</HeaderLabel>, width: '10%', render: (row) => row.platform },
  { key: 'impressionA', title: <HeaderLabel>展示量</HeaderLabel>, width: '11%', align: 'center', render: (row) => row.impressionA },
  { key: 'impressionB', title: <HeaderLabel>展示量</HeaderLabel>, width: '11%', align: 'center', render: (row) => row.impressionB },
  { key: 'clickA', title: <HeaderLabel>点击量</HeaderLabel>, width: '11%', align: 'center', render: (row) => row.clickA },
  { key: 'clickB', title: <HeaderLabel>点击量</HeaderLabel>, width: '11%', align: 'center', render: (row) => row.clickB },
  { key: 'install', title: <HeaderLabel>新进量</HeaderLabel>, width: '11%', align: 'center', render: (row) => row.install },
]

const defaultPagination: TablePaginationProps = {
  total: 20,
  totalPages: 2,
  pageSize: 10,
  currentPage: 1,
  pageItems: [1, 2],
  summaryText: '共20条数据',
  pageSizeText: '10条/页',
  jumpLabel: '跳至',
  jumpValue: '2',
  jumpSuffixText: '/2页',
}

const deliveryPlatformOptions: SelectOption[] = [
  { key: 'ams', label: 'AMS(广点通)' },
  { key: 'ocean', label: '巨量引擎(头条系)' },
]

const mediaOptions: SelectOption[] = [
  { key: 'ams', label: 'AMS(广点通)' },
  { key: 'headline', label: '巨量引擎(头条系)' },
]

const systemOptions: SelectOption[] = [
  { key: 'ios', label: 'iOS' },
  { key: 'android', label: '安卓' },
]

const defaultDeliveryPlatformKey = deliveryPlatformOptions[0]?.key
const defaultMediaKey = mediaOptions[0]?.key
const defaultSystemKey = systemOptions[0]?.key

interface FilterSelectProps {
  label: string
  selectedKey?: string
  options: SelectOption[]
  ariaLabel: string
  labelWidth: number
  width?: number
  onSelect?: (option: SelectOption) => void
}

const FilterSelect: React.FC<FilterSelectProps> = ({ label, selectedKey, options, ariaLabel, labelWidth, width = 219, onSelect }) => {
  return (
    <div
      className="o2-app-layout__filter-field"
      style={{
        '--o2-app-layout-filter-label-width': `${labelWidth}px`,
        '--o2-app-layout-filter-width': `${width}px`,
      } as React.CSSProperties}
    >
      <span className="o2-app-layout__filter-field-label">{label}</span>
      <Select
        selectedKey={selectedKey}
        options={options}
        ariaLabel={ariaLabel}
        listAriaLabel={`${ariaLabel}选项列表`}
        className="o2-app-layout__filter-select"
        size="medium"
        onSelect={onSelect}
      />
    </div>
  )
}

export const O2AppLayout: React.FC<O2AppLayoutProps> = ({
  children,
  className = '',
  tabs = defaultTabs,
  filters,
  activeTopKey,
  defaultActiveTopKey = DEFAULT_TOP_KEY,
  activeSideKey,
  defaultActiveSideKey = DEFAULT_SIDE_KEY,
  activeTabKey,
  defaultActiveTabKey = DEFAULT_TAB_KEY,
  onTopItemChange,
  onSideItemChange,
  onTabChange,
}) => {
  const [innerActiveTopKey, setInnerActiveTopKey] = useState(defaultActiveTopKey)
  const [innerActiveSideKey, setInnerActiveSideKey] = useState(defaultActiveSideKey)
  const [deliveryPlatformKey, setDeliveryPlatformKey] = useState<string | undefined>(defaultDeliveryPlatformKey)
  const [mediaKey, setMediaKey] = useState<string | undefined>(defaultMediaKey)
  const [systemKey, setSystemKey] = useState<string | undefined>(defaultSystemKey)
  const currentActiveTopKey = activeTopKey ?? innerActiveTopKey
  const currentActiveSideKey = activeSideKey ?? innerActiveSideKey

  const handleTopItemClick = (key: string) => {
    if (activeTopKey === undefined) {
      setInnerActiveTopKey(key)
    }

    onTopItemChange?.(key)
  }

  const handleSideItemClick = (key: string) => {
    if (activeSideKey === undefined) {
      setInnerActiveSideKey(key)
    }

    onSideItemChange?.(key)
  }

  const handleClearFilters = () => {
    setDeliveryPlatformKey(undefined)
    setMediaKey(undefined)
    setSystemKey(undefined)
  }

  const renderFilters = filters ?? (
    <>
      <FilterSelect
        label="投放平台："
        selectedKey={deliveryPlatformKey}
        options={deliveryPlatformOptions}
        ariaLabel="投放平台筛选"
        labelWidth={76}
        onSelect={(option) => setDeliveryPlatformKey(option.key)}
      />
      <FilterSelect
        label="一级媒体："
        selectedKey={mediaKey}
        options={mediaOptions}
        ariaLabel="一级媒体筛选"
        labelWidth={68}
        onSelect={(option) => setMediaKey(option.key)}
      />
      <FilterSelect
        label="平台："
        selectedKey={systemKey}
        options={systemOptions}
        ariaLabel="平台筛选"
        labelWidth={42}
        onSelect={(option) => setSystemKey(option.key)}
      />
      <div className="o2-app-layout__toolbar-actions">
        <Button size="medium">查询</Button>
        <Button variant="outline" theme="gray" size="medium" onClick={handleClearFilters}>清空</Button>
      </div>
    </>
  )

  return (
    <div className={['o2-app-layout', className].filter(Boolean).join(' ')}>
      <header className="o2-app-layout__topbar">
        <div className="o2-app-layout__brand" aria-label="模版2品牌标识">
          <span className="o2-app-layout__brand-mark">
            <BrandMark />
          </span>
        </div>

        <nav className="o2-app-layout__top-menu" aria-label="模版2顶部导航">
          {topItems.map((item) => {
            const isActive = currentActiveTopKey === item.key

            return (
              <button
                key={item.key}
                type="button"
                className={['o2-app-layout__top-item', isActive && 'o2-app-layout__top-item--active'].filter(Boolean).join(' ')}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleTopItemClick(item.key)}
              >
                <span className="o2-app-layout__top-item-icon">{item.icon}</span>
                <span className="o2-app-layout__top-item-label">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="o2-app-layout__top-actions">
          <button type="button" className="o2-app-layout__top-action" aria-label="下载">
            <DownloadIcon />
          </button>
          <button type="button" className="o2-app-layout__top-action" aria-label="消息提醒">
            <BellIcon />
          </button>
          <button type="button" className="o2-app-layout__top-action" aria-label="帮助">
            <HelpIcon />
          </button>
          <span className="o2-app-layout__locale">CN</span>
          <span className="o2-app-layout__top-divider" aria-hidden="true" />
          <span className="o2-app-layout__username">v_miny…</span>
          <span className="o2-app-layout__avatar">S</span>
        </div>
      </header>

      <div className="o2-app-layout__body">
        <aside className="o2-app-layout__sidebar">
          <div className="o2-app-layout__sidebar-main">
            <div className="o2-app-layout__game">
              <div className="o2-app-layout__game-cover" aria-hidden="true">
                <span className="o2-app-layout__game-cover-glow" />
                <span className="o2-app-layout__game-cover-badge">S15</span>
              </div>
              <span className="o2-app-layout__game-title">王者荣耀</span>
            </div>

            <nav className="o2-app-layout__side-menu" aria-label="模版2侧边导航">
              {sideItems.map((item) => {
                const isActive = currentActiveSideKey === item.key

                return (
                  <button
                    key={item.key}
                    type="button"
                    className={['o2-app-layout__side-item', isActive && 'o2-app-layout__side-item--active'].filter(Boolean).join(' ')}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSideItemClick(item.key)}
                  >
                    <span className="o2-app-layout__side-item-icon">{item.icon}</span>
                    <span className="o2-app-layout__side-item-label" title={item.label}>{item.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="o2-app-layout__side-footer">
            {footerItems.map((item) => (
              <span key={item.key} className="o2-app-layout__side-footer-item">
                {item.icon}
              </span>
            ))}
          </div>
        </aside>

        <main className="o2-app-layout__main">
          <div className="o2-app-layout__workspace">
            <div className="o2-app-layout__header-shell">
              <div className="o2-app-layout__tabs-row">
                <Tabs
                  items={tabs}
                  activeKey={activeTabKey}
                  defaultActiveKey={defaultActiveTabKey}
                  ariaLabel="模版2页签"
                  className="o2-app-layout__tabs"
                  onSelect={onTabChange}
                />
              </div>

              <div className="o2-app-layout__toolbar">
                {renderFilters}
              </div>
            </div>

            <div className="o2-app-layout__content">
              <div className="o2-app-layout__content-surface">
                {children ?? (
                  <Table
                    width="100%"
                    columns={defaultColumns}
                    data={defaultRows}
                    pagination={defaultPagination}
                    ariaLabel="模版2表格示例"
                    className="o2-app-layout__table"
                  />
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
