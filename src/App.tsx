import { useState } from 'react'
import './demo.css'
import {
  Alert,
  Breadcrumb,
  Button,
  ButtonGroup,
  Cascader,
  CheckboxGroup,
  DateRangePicker,
  Dialog,
  EmptyState,
  GlobalNotice,
  Input,
  InputAddon,
  InputGroup,
  InputSelect,
  O2AppLayout,
  O2BasicTemplate,
  RadioButtonGroup,
  SearchInput,
  Select,
  Table,
  TableRowIndicator,
  TableStatus,
  Tabs,
  Tag,
  Tooltip,
  TreeBranch,
  TopNavigation,
  type BreadcrumbItem,
  type CascaderOption,
  type CheckboxOption,
  type DateRangeValue,
  type GlobalNoticeTone,
  type RadioButtonOption,
  type SelectOption,
  type TableColumn,
  type TabsItem,
  type TopNavigationAction,
  type TopNavigationItem,
  type TopNavigationUser,
  type TreeBranchItem,
} from './index'

interface PreviewItem {
  id: string
  label: string
  title: string
  description: string
  hint: string
  tags: string[]
}

interface PreviewGroup {
  id: string
  label: string
  description: string
  items: PreviewItem[]
}

interface PreviewItemWithGroup extends PreviewItem {
  groupId: string
  groupLabel: string
}

interface ReportRow extends Record<string, unknown> {
  key: string
  plan: string
  channel: string
  owner: string
  spend: string
  conversion: string
  status: 'success' | 'warning' | 'error'
}

const previewGroups: PreviewGroup[] = [
  {
    id: 'templates',
    label: '页面模版',
    description: '统一页面入口与生成骨架。',
    items: [
      {
        id: 'basic-template',
        label: 'O2BasicTemplate',
        title: '模版1 · O2BasicTemplate',
        description: '适用于普通页面，优先承载常规列表页、详情页和不带筛选头部的内容页面。',
        hint: '普通页面默认走模版1，保留固定顶部导航和左侧导航结构。',
        tags: ['模版1', '常规页面', '固定骨架'],
      },
      {
        id: 'app-layout',
        label: 'O2AppLayout',
        title: '模版2 · O2AppLayout',
        description: '适用于头部包含 Tab + 筛选区的页面，是筛选表格页的统一骨架入口。',
        hint: '头部需要 Tab 和筛选区域时，必须切到模版2。',
        tags: ['模版2', 'Tab + 筛选', '筛选表格页'],
      },
    ],
  },
  {
    id: 'forms',
    label: '表单录入',
    description: '高频表单与筛选输入组件。',
    items: [
      {
        id: 'button',
        label: 'Button',
        title: '按钮',
        description: '保留一个主要 CTA 场景，用按钮反馈当前操作次数。',
        hint: '命中按钮控件时，必须复用现有 O2 按钮样式。',
        tags: ['主操作', 'ButtonGroup', '可点击'],
      },
      {
        id: 'input',
        label: 'Input',
        title: '输入框',
        description: '用金额录入场景展示 Input / InputGroup / InputSelect 的组合方式。',
        hint: '输入类场景优先在现有输入框骨架上替换文案，不改结构。',
        tags: ['InputGroup', '金额录入', '受控输入'],
      },
      {
        id: 'search-input',
        label: 'SearchInput',
        title: '搜索框',
        description: '用单一搜索框展示内容检索场景，保留即时输入反馈。',
        hint: '搜索控件统一复用当前 O2 搜索组件。',
        tags: ['搜索', '受控输入', '即时反馈'],
      },
      {
        id: 'select',
        label: 'Select',
        title: '下拉选择器',
        description: '用单个媒体筛选场景展示选择结果回填。',
        hint: '选择器只改选项内容，不改尺寸、内边距和展开结构。',
        tags: ['单选筛选', '结果回填', 'Dropdown'],
      },
      {
        id: 'cascader',
        label: 'Cascader',
        title: '级联选择器',
        description: '适合行业 / 业务 / 资源位等层级路径选择。',
        hint: '层级信息优先用级联控件承接，不拆成多个零散下拉框。',
        tags: ['路径选择', '级联', '层级导航'],
      },
      {
        id: 'date-range',
        label: 'DateRangePicker',
        title: '日期范围选择器',
        description: '展示一个统一的时间区间筛选场景，用于报表和筛选表格页。',
        hint: '时间筛选统一使用日期控件家族，不再自造时间输入样式。',
        tags: ['时间筛选', 'DateRangePicker', '报表页'],
      },
      {
        id: 'radio-group',
        label: 'RadioButtonGroup',
        title: '单选按钮组',
        description: '用维度切换场景展示单选组选中状态与键盘可操作性。',
        hint: '互斥选项优先使用单选按钮组，不拼接自定义 pill。',
        tags: ['维度切换', '互斥选择', '键盘可达'],
      },
      {
        id: 'checkbox-group',
        label: 'CheckboxGroup',
        title: '多选框组',
        description: '用监控指标订阅场景展示多选状态管理。',
        hint: '多选类场景统一复用当前多选框组件。',
        tags: ['多选', '状态反馈', '配置项'],
      },
    ],
  },
  {
    id: 'navigation',
    label: '导航结构',
    description: '页面层级、结构切换与信息定位。',
    items: [
      {
        id: 'breadcrumb',
        label: 'Breadcrumb',
        title: '面包屑',
        description: '用层级路径回溯当前页面位置，并可切换当前节点。',
        hint: '面包屑组件结构已锁定，只更新业务文案与层级。',
        tags: ['层级回溯', '当前位置', '导航'],
      },
      {
        id: 'tabs',
        label: 'Tabs',
        title: '标签页',
        description: '用单一 Tab 容器展示页面内分栏切换。',
        hint: '顶部分栏切换统一复用当前标签页组件。',
        tags: ['Tab', '分栏切换', '一级视图'],
      },
      {
        id: 'tree-branch',
        label: 'TreeBranch',
        title: '树分支',
        description: '适合素材目录、资源树或业务域结构导航。',
        hint: '树结构保留当前交互手势，不拆成手写列表。',
        tags: ['树导航', '目录结构', '展开收起'],
      },
      {
        id: 'top-navigation',
        label: 'TopNavigation',
        title: '顶部导航',
        description: '承载工作台级切换、顶部动作区与用户入口。',
        hint: '系统级页面优先用顶部导航，不新增自定义头部栏。',
        tags: ['工作台导航', '顶部动作', '用户入口'],
      },
    ],
  },
  {
    id: 'feedback',
    label: '反馈与状态',
    description: '提示、状态与空态反馈。',
    items: [
      {
        id: 'tooltip',
        label: 'Tooltip',
        title: '文字提示',
        description: '用于解释字段、指标或补充 hover 信息。',
        hint: '轻量说明优先用 Tooltip，不占用主布局空间。',
        tags: ['Hover 提示', '说明补充', '轻量反馈'],
      },
      {
        id: 'tag',
        label: 'Tag',
        title: '标签',
        description: '用单个可移除标签展示状态或筛选条件。',
        hint: '标签尺寸和圆角保持不变，只替换文案和语义色。',
        tags: ['状态标签', '可移除', '条件展示'],
      },
      {
        id: 'alert',
        label: 'Alert',
        title: '告警提示',
        description: '适合块级风险提示、说明和操作引导。',
        hint: '块级风险提示统一复用 Alert，不另起自定义卡片。',
        tags: ['块级提示', '风险告警', '操作引导'],
      },
      {
        id: 'global-notice',
        label: 'GlobalNotice',
        title: '全局提醒',
        description: '适合页面顶部或系统范围的轻量提醒通知。',
        hint: '全局提醒统一使用 GlobalNotice 组件。',
        tags: ['轻提醒', '系统通知', 'Tone 切换'],
      },
      {
        id: 'dialog',
        label: 'Dialog',
        title: '对话框',
        description: '展示一个最小确认弹窗，用于确认类动作。',
        hint: '确认中断流程优先走对话框，不直接覆盖页面内容。',
        tags: ['弹窗', '确认动作', '受控开关'],
      },
      {
        id: 'empty-state',
        label: 'EmptyState',
        title: '空状态',
        description: '用于列表、结果页或初始化页面的缺省内容。',
        hint: '空状态统一使用当前插画和按钮区，不重新设计空页。',
        tags: ['空态', '引导操作', '缺省结果'],
      },
    ],
  },
  {
    id: 'data',
    label: '数据展示',
    description: '适合表格页与指标列表。',
    items: [
      {
        id: 'table',
        label: 'Table',
        title: '表格',
        description: '用一个带分页的表格展示 O2 表格控件的代表性用法。',
        hint: '表格页优先复用 Table，不单独重写表头、分页与状态样式。',
        tags: ['表格页', '分页', '状态列'],
      },
    ],
  },
]

const previewItems: PreviewItemWithGroup[] = previewGroups.flatMap((group) =>
  group.items.map((item) => ({
    ...item,
    groupId: group.id,
    groupLabel: group.label,
  })),
)

const budgetModeOptions: SelectOption[] = [
  { key: 'daily', label: '日预算' },
  { key: 'total', label: '总预算' },
  { key: 'package', label: '项目预算' },
]

const mediaOptions: SelectOption[] = [
  { key: 'all', label: '全部媒体' },
  { key: 'gdt', label: 'AMS(广点通)' },
  { key: 'ocean', label: '巨量引擎(头条系)' },
  { key: 'bilibili', label: 'B站商业化' },
]

const cascaderOptions: CascaderOption[] = [
  {
    key: 'game',
    label: '游戏行业',
    children: [
      {
        key: 'moba',
        label: 'MOBA',
        children: [
          { key: 'king', label: '王者荣耀' },
          { key: 'valor', label: '无畏契约' },
        ],
      },
      {
        key: 'fps',
        label: '射击竞技',
        children: [
          { key: 'codm', label: '使命召唤手游' },
          { key: 'pubgm', label: 'PUBG Mobile' },
        ],
      },
    ],
  },
  {
    key: 'social',
    label: '社交娱乐',
    children: [
      {
        key: 'music',
        label: '音乐娱乐',
        children: [
          { key: 'kg', label: '全民 K 歌' },
          { key: 'we-sing', label: 'WeSing' },
        ],
      },
    ],
  },
]

const radioOptions: RadioButtonOption[] = [
  { value: 'day', label: '按日' },
  { value: 'week', label: '按周' },
  { value: 'month', label: '按月' },
]

const checkboxOptions: CheckboxOption[] = [
  { value: 'exposure', label: '展示量' },
  { value: 'click', label: '点击量' },
  { value: 'install', label: '新增量' },
  { value: 'roi', label: 'ROI' },
]

const breadcrumbItemsBase: BreadcrumbItem[] = [
  { key: 'workbench', label: '工作台' },
  { key: 'creative', label: '素材中心' },
  { key: 'detail', label: '计划详情' },
]

const tabsItems: TabsItem[] = [
  { key: 'overview', label: '概览' },
  { key: 'materials', label: '素材表现' },
  { key: 'risk', label: '风险看板' },
]

const treeBranchItems: TreeBranchItem[] = [
  {
    key: 'creative-center',
    label: '素材中心',
    kind: 'folder',
    defaultExpanded: true,
    children: [
      {
        key: 'creative-suite',
        label: '创意套件',
        kind: 'folder',
        defaultExpanded: true,
        children: [
          { key: 'creative-ai', label: 'AI 文案' },
          { key: 'creative-video', label: '视频模板' },
        ],
      },
      { key: 'creative-tag', label: '素材标签' },
    ],
  },
  {
    key: 'data-center',
    label: '数据中心',
    kind: 'folder',
    children: [
      { key: 'daily-report', label: '投放日报' },
      { key: 'channel-report', label: '渠道报表' },
    ],
  },
]

const topNavigationItems: TopNavigationItem[] = [
  { key: 'workbench', label: '工作台' },
  { key: 'delivery', label: '投放工具', count: 6 },
  { key: 'creative', label: '素材中心' },
  { key: 'data', label: '数据中心' },
]

const noticeToneOptions: GlobalNoticeTone[] = ['info', 'success', 'warning', 'error']

const topNavigationUser: TopNavigationUser = {
  name: 'Lillian',
  displayName: 'Lillian / Design Ops',
  avatar: <span className="demo-avatar-chip">LL</span>,
}

const topNavigationActionLabelMap: Record<string, string> = {
  bell: '消息中心',
  help: '帮助中心',
}

const reportRows: ReportRow[] = [
  {
    key: '1',
    plan: '新赛季冷启投放',
    channel: 'AMS(广点通)',
    owner: 'Lillian',
    spend: '¥ 32,560',
    conversion: '4.82%',
    status: 'success',
  },
  {
    key: '2',
    plan: '内容种草人群扩量',
    channel: '巨量引擎(头条系)',
    owner: 'Aiden',
    spend: '¥ 27,400',
    conversion: '3.76%',
    status: 'warning',
  },
  {
    key: '3',
    plan: '高价值回流计划',
    channel: 'AMS(广点通)',
    owner: 'Mia',
    spend: '¥ 18,920',
    conversion: '5.09%',
    status: 'success',
  },
  {
    key: '4',
    plan: '渠道异常排查',
    channel: 'B站商业化',
    owner: 'Noah',
    spend: '¥ 9,800',
    conversion: '1.84%',
    status: 'error',
  },
  {
    key: '5',
    plan: '品牌词投放回补',
    channel: 'AMS(广点通)',
    owner: 'Lillian',
    spend: '¥ 11,360',
    conversion: '4.12%',
    status: 'success',
  },
  {
    key: '6',
    plan: '活动页转化提效',
    channel: '巨量引擎(头条系)',
    owner: 'Aiden',
    spend: '¥ 16,900',
    conversion: '2.97%',
    status: 'warning',
  },
]

const reportColumns: TableColumn<ReportRow>[] = [
  {
    key: 'plan',
    title: '计划',
    width: '32%',
    render: (row) => (
      <div className="demo-table-plan">
        <TableRowIndicator type="checkbox" checked={row.status !== 'error'} />
        <span>{row.plan}</span>
      </div>
    ),
  },
  {
    key: 'status',
    title: '状态',
    width: '16%',
    render: (row) => (
      <TableStatus tone={row.status}>
        {row.status === 'success' ? '稳定' : row.status === 'warning' ? '关注' : '异常'}
      </TableStatus>
    ),
  },
  {
    key: 'channel',
    title: '渠道',
    width: '20%',
  },
  {
    key: 'owner',
    title: '负责人',
    width: '14%',
  },
  {
    key: 'spend',
    title: '消耗',
    width: '10%',
    align: 'right',
  },
  {
    key: 'conversion',
    title: '转化率',
    width: '8%',
    align: 'right',
  },
]

const formatDate = (date: Date | null) => {
  if (!date) {
    return '未选择'
  }

  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

const formatDateRange = (value: DateRangeValue) => {
  return `${formatDate(value.startDate)} ~ ${formatDate(value.endDate)}`
}

const ArrowRightIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3.5 8H12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M9.5 5L12.5 8L9.5 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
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

const topNavigationActions: TopNavigationAction[] = [
  { key: 'bell', icon: <BellIcon />, label: '消息中心' },
  { key: 'help', icon: <HelpIcon />, label: '帮助中心' },
]

export default function App() {
  const [activePreviewId, setActivePreviewId] = useState(previewItems[0]?.id ?? 'basic-template')
  const [buttonClicks, setButtonClicks] = useState(0)
  const [budgetModeKey, setBudgetModeKey] = useState('daily')
  const [budgetValue, setBudgetValue] = useState('50000')
  const [singleInputValue, setSingleInputValue] = useState('素材计划-A')
  const [textareaValue, setTextareaValue] = useState('这里填写投放策略说明，支持多行录入。')
  const [searchKeyword, setSearchKeyword] = useState('王者荣耀')
  const [selectKey, setSelectKey] = useState('all')
  const [cascaderKeys, setCascaderKeys] = useState<string[]>(['game', 'moba', 'king'])
  const [cascaderText, setCascaderText] = useState('游戏行业 / MOBA / 王者荣耀')
  const [dateRange, setDateRange] = useState<DateRangeValue>({
    startDate: new Date(2026, 3, 1),
    endDate: new Date(2026, 3, 9),
  })
  const [radioValue, setRadioValue] = useState('day')
  const [checkboxValues, setCheckboxValues] = useState<string[]>(['exposure', 'install'])
  const [activeBreadcrumbKey, setActiveBreadcrumbKey] = useState('detail')
  const [activeTabKey, setActiveTabKey] = useState('overview')
  const [activeTreeKey, setActiveTreeKey] = useState('creative-ai')
  const [expandedTreeKeys, setExpandedTreeKeys] = useState<string[]>(['creative-center', 'creative-suite'])
  const [activeTopNavigationKey, setActiveTopNavigationKey] = useState('delivery')
  const [lastTopNavigationAction, setLastTopNavigationAction] = useState('暂无动作')
  const [tooltipOpen, setTooltipOpen] = useState(false)
  const [tagVisible, setTagVisible] = useState(true)
  const [alertVisible, setAlertVisible] = useState(true)
  const [noticeVisible, setNoticeVisible] = useState(true)
  const [noticeTone, setNoticeTone] = useState<GlobalNoticeTone>('info')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogResult, setDialogResult] = useState('尚未操作')
  const [emptyActionCount, setEmptyActionCount] = useState(0)
  const [tablePage, setTablePage] = useState(1)

  const activePreview = previewItems.find((item) => item.id === activePreviewId) ?? previewItems[0]
  const selectedBudgetModeLabel = budgetModeOptions.find((option) => option.key === budgetModeKey)?.label ?? '未选择'
  const selectedMediaLabel = mediaOptions.find((option) => option.key === selectKey)?.label ?? '未选择'
  const selectedRadioLabel = radioOptions.find((option) => option.value === radioValue)?.label ?? '未选择'
  const selectedCheckboxLabels = checkboxOptions
    .filter((option) => checkboxValues.includes(option.value))
    .map((option) => option.label)
    .join('、') || '未选择'
  const selectedBreadcrumbLabel = breadcrumbItemsBase.find((item) => item.key === activeBreadcrumbKey)?.label ?? '当前位置'
  const selectedTabLabel = tabsItems.find((item) => item.key === activeTabKey)?.label ?? '概览'
  const selectedTreeLabel = 'label' in (treeBranchItems[0] ?? {})
    ? (treeBranchItems.flatMap((item) => [item, ...(item.children ?? []), ...((item.children ?? []).flatMap((child) => child.children ?? []))]).find((item) => item.key === activeTreeKey)?.label ?? '未选择节点')
    : '未选择节点'
  const selectedTopNavigationLabel = topNavigationItems.find((item) => item.key === activeTopNavigationKey)?.label ?? '工作台'

  const topNavigationActionsWithHandlers = topNavigationActions.map((action) => ({
    ...action,
    onClick: () => {
      setLastTopNavigationAction(topNavigationActionLabelMap[action.key] ?? action.label ?? action.key)
    },
  }))

  const previewBody = (() => {
    switch (activePreview.id) {
      case 'button':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--inline">
              <ButtonGroup>
                <Button icon={<ArrowRightIcon />} iconPosition="right" onClick={() => setButtonClicks((current) => current + 1)}>
                  保存当前筛选
                </Button>
                <Button variant="secondary" theme="white" onClick={() => setButtonClicks(0)}>
                  清空次数
                </Button>
              </ButtonGroup>
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">当前反馈</span>
                <strong>{buttonClicks} 次</strong>
                <p>主操作按钮每点击一次都会实时回写状态。</p>
              </div>
            </div>
          </>
        )
      case 'input':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--form demo-preview-stage--input-showcase">
              <div className="demo-input-sample">
                <span className="demo-input-sample__label">单行输入</span>
                <Input
                  block
                  aria-label="单行输入框"
                  placeholder="请输入素材名称"
                  value={singleInputValue}
                  onChange={(event) => setSingleInputValue(event.target.value)}
                />
              </div>

              <div className="demo-input-sample">
                <span className="demo-input-sample__label">多行文本输入</span>
                <Input
                  block
                  multiline
                  rows={4}
                  resize="vertical"
                  aria-label="多行文本输入框"
                  placeholder="请输入投放策略说明"
                  value={textareaValue}
                  onChange={(event) => setTextareaValue(event.target.value)}
                />
              </div>

              <div className="demo-input-sample">
                <span className="demo-input-sample__label">组合输入</span>
                <InputGroup
                  before={
                    <InputSelect
                      width={96}
                      options={budgetModeOptions}
                      selectedKey={budgetModeKey}
                      ariaLabel="预算模式"
                      listAriaLabel="预算模式选项"
                      onSelect={(option) => setBudgetModeKey(option.key)}
                    />
                  }
                  after={
                    <InputAddon tone="filled" align="center" width={40}>
                      元
                    </InputAddon>
                  }
                  inputWidth={200}
                >
                  <Input aria-label="预算输入框" value={budgetValue} onChange={(event) => setBudgetValue(event.target.value)} />
                </InputGroup>
              </div>
            </div>
            <div className="demo-feedback-grid">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">单行输入值</span>
                <strong>{singleInputValue || '未填写'}</strong>
              </div>
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">文本输入值</span>
                <strong>{textareaValue || '未填写'}</strong>
              </div>
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">预算类型</span>
                <strong>{selectedBudgetModeLabel}</strong>
              </div>
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">组合输入结果</span>
                <strong>{budgetValue || '未填写'}</strong>
              </div>
            </div>
          </>
        )
      case 'search-input':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--form">
              <SearchInput
                block
                variant="outline"
                placeholder="搜索素材、计划或媒体"
                value={searchKeyword}
                onChange={(event) => setSearchKeyword(event.target.value)}
                aria-label="搜索框"
              />
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">检索关键词</span>
                <strong>{searchKeyword || '未输入'}</strong>
                <p>搜索框保留一个代表性样式，并实时反馈输入结果。</p>
              </div>
            </div>
          </>
        )
      case 'select':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--form">
              <Select
                selectedKey={selectKey}
                options={mediaOptions}
                ariaLabel="媒体筛选"
                listAriaLabel="媒体筛选选项"
                onSelect={(option) => setSelectKey(option.key)}
              />
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">当前选择</span>
                <strong>{selectedMediaLabel}</strong>
                <p>选中内容会回填到筛选框本身。</p>
              </div>
            </div>
          </>
        )
      case 'cascader':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--form">
              <Cascader
                selectedKeys={cascaderKeys}
                options={cascaderOptions}
                ariaLabel="行业路径选择"
                listAriaLabel="行业路径选项"
                onSelect={(payload) => {
                  setCascaderKeys(payload.keys)
                  setCascaderText(payload.path.map((item) => item.label).join(' / '))
                }}
              />
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">当前路径</span>
                <strong>{cascaderText}</strong>
                <p>级联选择器适合行业、业务域和资源位路径选择。</p>
              </div>
            </div>
          </>
        )
      case 'date-range':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--wide demo-preview-stage--date-range">
              <div className="demo-date-range-shell">
                <DateRangePicker
                  startDate={dateRange.startDate}
                  endDate={dateRange.endDate}
                  ariaLabel="日期范围筛选"
                  calendarAriaLabel="日期范围面板"
                  onSelect={(value) => setDateRange(value)}
                />
              </div>
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">当前时间区间</span>
                <strong>{formatDateRange(dateRange)}</strong>
                <p>筛选表格页、报表页统一复用日期范围组件。</p>
              </div>
            </div>
          </>
        )
      case 'radio-group':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--inline">
              <RadioButtonGroup
                options={radioOptions}
                value={radioValue}
                onChange={(option) => setRadioValue(option.value)}
                ariaLabel="时间维度切换"
              />
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">已选维度</span>
                <strong>{selectedRadioLabel}</strong>
                <p>互斥选项统一使用单选按钮组承载。</p>
              </div>
            </div>
          </>
        )
      case 'checkbox-group':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--form">
              <CheckboxGroup
                options={checkboxOptions}
                values={checkboxValues}
                columns={2}
                ariaLabel="监控指标选择"
                onChange={(values) => setCheckboxValues(values)}
              />
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">当前勾选</span>
                <strong>{selectedCheckboxLabels}</strong>
                <p>多选类组件保留统一勾选框与间距规范。</p>
              </div>
            </div>
          </>
        )
      case 'breadcrumb':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--inline">
              <Breadcrumb
                items={breadcrumbItemsBase}
                currentKey={activeBreadcrumbKey}
                onSelect={(item) => setActiveBreadcrumbKey(item.key)}
              />
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">当前位置</span>
                <strong>{selectedBreadcrumbLabel}</strong>
                <p>面包屑项只切换内容层级，不改组件结构。</p>
              </div>
            </div>
          </>
        )
      case 'tabs':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--stack">
              <Tabs items={tabsItems} activeKey={activeTabKey} onSelect={(item) => setActiveTabKey(item.key)} />
              <div className="demo-selected-panel">
                <span className="demo-selected-panel__label">当前内容面板</span>
                <strong>{selectedTabLabel}</strong>
                <p>页面内切换统一使用标签页，避免手写自定义 Tab。</p>
              </div>
            </div>
          </>
        )
      case 'tree-branch':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--tree">
              <div className="demo-tree-shell">
                <TreeBranch
                  items={treeBranchItems}
                  activeKey={activeTreeKey}
                  expandedKeys={expandedTreeKeys}
                  onSelect={(item) => setActiveTreeKey(item.key)}
                  onExpandedChange={(keys) => setExpandedTreeKeys(keys)}
                />
              </div>
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">激活节点</span>
                <strong>{selectedTreeLabel}</strong>
                <p>当前展开键：{expandedTreeKeys.join(' / ') || '无'}</p>
              </div>
            </div>
          </>
        )
      case 'top-navigation':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--wide">
              <div className="demo-surface-board demo-surface-board--navigation">
                <TopNavigation
                  items={topNavigationItems}
                  activeKey={activeTopNavigationKey}
                  actions={topNavigationActionsWithHandlers}
                  user={topNavigationUser}
                  workspaceName="O2 Design Workspace"
                  locale="ZH"
                  onSelect={(item) => setActiveTopNavigationKey(item.key)}
                />
              </div>
            </div>
            <div className="demo-feedback-grid">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">当前栏目</span>
                <strong>{selectedTopNavigationLabel}</strong>
              </div>
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">最近动作</span>
                <strong>{lastTopNavigationAction}</strong>
              </div>
            </div>
          </>
        )
      case 'tooltip':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--inline">
              <Tooltip
                content="筛选项命中现有 O2 组件时，只允许调整业务内容，不允许改控件结构。"
                open={tooltipOpen}
                onOpenChange={setTooltipOpen}
              >
                <button type="button" className="demo-tooltip-trigger" onClick={() => setTooltipOpen((current) => !current)}>
                  {tooltipOpen ? '收起说明' : '查看说明'}
                </button>
              </Tooltip>
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">当前状态</span>
                <strong>{tooltipOpen ? '提示已展开' : '提示已收起'}</strong>
                <p>Tooltip 既支持悬停，也支持受控开合。</p>
              </div>
            </div>
          </>
        )
      case 'tag':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--inline">
              {tagVisible ? (
                <Tag tone="blue" variant="solid" closable onClose={() => setTagVisible(false)}>
                  已同步模板约束
                </Tag>
              ) : (
                <Button variant="outline" theme="blue" size="small" onClick={() => setTagVisible(true)}>
                  重新展示标签
                </Button>
              )}
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">标签状态</span>
                <strong>{tagVisible ? '显示中' : '已移除'}</strong>
                <p>标签组件只用展示一个代表性状态即可。</p>
              </div>
            </div>
          </>
        )
      case 'alert':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--stack">
              {alertVisible ? (
                <Alert
                  tone="warning"
                  title="检测到页面使用了模版2"
                  description="请继续在头部区域复用现有 Tab 和筛选控件，不新增自定义壳层。"
                  actionText="查看规范"
                  extraText="请优先处理"
                  closable
                  onClose={() => setAlertVisible(false)}
                />
              ) : (
                <Button variant="outline" theme="blue" size="small" onClick={() => setAlertVisible(true)}>
                  重新展示告警
                </Button>
              )}
            </div>
          </>
        )
      case 'global-notice':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--stack">
              <ButtonGroup size="small">
                {noticeToneOptions.map((tone) => (
                  <Button
                    key={tone}
                    size="small"
                    variant={noticeTone === tone ? 'primary' : 'outline'}
                    theme="blue"
                    onClick={() => {
                      setNoticeTone(tone)
                      setNoticeVisible(true)
                    }}
                  >
                    {tone}
                  </Button>
                ))}
              </ButtonGroup>
              {noticeVisible ? (
                <GlobalNotice
                  tone={noticeTone}
                  message={`当前全局提醒 tone：${noticeTone}`}
                  closable
                  onClose={() => setNoticeVisible(false)}
                />
              ) : (
                <Button variant="outline" theme="blue" size="small" onClick={() => setNoticeVisible(true)}>
                  重新展示提醒
                </Button>
              )}
            </div>
          </>
        )
      case 'dialog':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--inline">
              <Button onClick={() => setDialogOpen(true)}>打开确认弹窗</Button>
              <span className="demo-inline-note">最近结果：{dialogResult}</span>
            </div>
            <Dialog
              open={dialogOpen}
              title="确认应用模板约束"
              description="应用后将继续复用现有 O2 组件结构，只替换业务内容。"
              onClose={() => {
                setDialogOpen(false)
                setDialogResult('点击右上角关闭')
              }}
              onCancel={() => {
                setDialogOpen(false)
                setDialogResult('已取消')
              }}
              onConfirm={() => {
                setDialogOpen(false)
                setDialogResult('已确认')
              }}
            >
              <p className="demo-dialog-content">确认类动作统一通过 Dialog 承接，避免直接打断页面结构。</p>
            </Dialog>
          </>
        )
      case 'empty-state':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--wide">
              <div className="demo-empty-shell">
                <EmptyState
                  title="当前暂无筛选结果"
                  description="请调整媒体、时间或指标条件后再次查询。"
                  secondaryAction={
                    <Button variant="outline" theme="blue" size="small" onClick={() => setEmptyActionCount(0)}>
                      重置计数
                    </Button>
                  }
                  primaryAction={
                    <Button size="small" onClick={() => setEmptyActionCount((current) => current + 1)}>
                      重新查询
                    </Button>
                  }
                />
              </div>
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">主操作点击</span>
                <strong>{emptyActionCount} 次</strong>
                <p>空状态同时承担说明与引导操作，不再单独画空页。</p>
              </div>
            </div>
          </>
        )
      case 'table':
        return (
          <>
            <div className="demo-preview-stage demo-preview-stage--wide">
              <div className="demo-surface-board">
                <Table
                  columns={reportColumns}
                  data={reportRows}
                  rowKey="key"
                  width="100%"
                  ariaLabel="投放计划表"
                  pagination={{
                    total: reportRows.length,
                    totalPages: Math.ceil(reportRows.length / 4),
                    pageSize: 4,
                    currentPage: tablePage,
                    onPageChange: (page) => setTablePage(page),
                    summaryText: `共${reportRows.length}条计划`,
                    pageSizeText: '4条/页',
                    jumpLabel: '跳至',
                    jumpValue: String(tablePage),
                    jumpSuffixText: `/${Math.ceil(reportRows.length / 4)}页`,
                  }}
                />
              </div>
            </div>
            <div className="demo-feedback-list">
              <div className="demo-feedback-card">
                <span className="demo-feedback-card__label">当前页码</span>
                <strong>第 {tablePage} 页</strong>
                <p>表格页统一复用现有分页、表头和状态单元格样式。</p>
              </div>
            </div>
          </>
        )
      case 'basic-template':
        return (
          <div className="demo-preview-stage demo-preview-stage--wide">
            <div className="demo-layout-frame">
              <O2BasicTemplate>
                <div className="demo-template-card">
                  <span className="demo-template-card__eyebrow">模版1 适用场景</span>
                  <h3>普通页面 / 表单页 / 常规详情页</h3>
                  <p>这个模版保留固定顶部导航和左侧导航，内容区只承载业务内容本身。</p>
                  <ul className="demo-checklist">
                    <li>不带头部 Tab 和筛选条的页面优先走这里。</li>
                    <li>命中已有输入框、按钮、标签页等 O2 组件时继续原样复用。</li>
                    <li>模版骨架、留白和结构不可改，只填入业务内容。</li>
                  </ul>
                </div>
              </O2BasicTemplate>
            </div>
          </div>
        )
      case 'app-layout':
        return (
          <div className="demo-preview-stage demo-preview-stage--wide">
            <div className="demo-layout-frame demo-layout-frame--tall">
              <O2AppLayout />
            </div>
          </div>
        )
      default:
        return null
    }
  })()

  return (
    <div className="demo-page">
      <div className="demo-shell">
        <aside className="demo-sidebar">
          <div className="demo-sidebar__brand">
            <span className="demo-sidebar__eyebrow">O2 Design System</span>
            <h1 className="demo-sidebar__title">组件预览台</h1>
            <p className="demo-sidebar__desc">左侧切换组件，右侧只展示一个代表性、可交互的 O2 组件预览。</p>
          </div>

          <div className="demo-sidebar__summary">
            <div className="demo-sidebar__summary-card">
              <span>预览项</span>
              <strong>{previewItems.length}</strong>
            </div>
            <div className="demo-sidebar__summary-card">
              <span>当前分组</span>
              <strong>{activePreview.groupLabel}</strong>
            </div>
          </div>

          <nav className="demo-sidebar__nav" aria-label="组件预览导航">
            {previewGroups.map((group) => (
              <section key={group.id} className="demo-sidebar__group">
                <header className="demo-sidebar__group-header">
                  <h2>{group.label}</h2>
                  <p>{group.description}</p>
                </header>
                <div className="demo-sidebar__group-items">
                  {group.items.map((item) => {
                    const isActive = item.id === activePreview.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={['demo-sidebar__nav-item', isActive && 'demo-sidebar__nav-item--active'].filter(Boolean).join(' ')}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => setActivePreviewId(item.id)}
                      >
                        <span className="demo-sidebar__nav-label">{item.label}</span>
                        <span className="demo-sidebar__nav-hint">{item.tags[0]}</span>
                      </button>
                    )
                  })}
                </div>
              </section>
            ))}
          </nav>
        </aside>

        <main className="demo-main">
          <header className="demo-main__hero">
            <div>
              <span className="demo-main__eyebrow">单组件交互预览</span>
              <h2 className="demo-main__title">O2 组件库预览台</h2>
              <p className="demo-main__desc">
                这里仅保留组件与模版的代表性预览，左侧切换，右侧查看一个可交互示例，不额外展示规则说明区。
              </p>
            </div>
            <div className="demo-main__hero-metrics">
              <div className="demo-metric-card">
                <span>当前组件</span>
                <strong>{activePreview.label}</strong>
              </div>
              <div className="demo-metric-card">
                <span>当前提示</span>
                <strong>{activePreview.hint}</strong>
              </div>
            </div>
          </header>

          <section className="demo-preview-panel">
            <header className="demo-preview-panel__header">
              <div>
                <span className="demo-preview-panel__eyebrow">{activePreview.groupLabel}</span>
                <h2>{activePreview.title}</h2>
                <p>{activePreview.description}</p>
              </div>
              <div className="demo-tag-list" aria-label="当前组件标签">
                {activePreview.tags.map((tag) => (
                  <span key={tag} className="demo-tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </header>

            <div className="demo-preview-panel__tip">{activePreview.hint}</div>
            <div className="demo-preview-panel__body">{previewBody}</div>
          </section>
        </main>
      </div>
    </div>
  )
}
