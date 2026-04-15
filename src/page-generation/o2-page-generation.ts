export type O2PageTemplateKey = 'template1' | 'template2'

export type O2PageType = 'default' | 'table' | 'filter-table' | 'dashboard' | 'form' | 'detail'

export type O2TemplateComponentName = 'O2BasicTemplate' | 'O2AppLayout'

export type O2ComponentName =
  | 'Alert'
  | 'Breadcrumb'
  | 'Button'
  | 'Checkbox'
  | 'CheckboxGroup'
  | 'DatePicker'
  | 'DateRangePicker'
  | 'Dialog'
  | 'EmptyState'
  | 'GlobalNotice'
  | 'Input'
  | 'InputGroup'
  | 'InputSelect'
  | 'RadioButtonGroup'
  | 'SearchInput'
  | 'Select'
  | 'Table'
  | 'Tabs'
  | 'Tag'
  | 'TopNavigation'
  | 'TreeBranch'

export interface O2TemplateEntry {
  key: O2PageTemplateKey
  label: string
  componentName: O2TemplateComponentName
  exportName: 'O2BasicTemplate' | 'O2AppLayout'
  alias: 'BasicTemplate' | 'AppLayout'
  figmaReference: '模版1.svg' | '模版2.svg'
  applicablePageTypes: O2PageType[]
  triggerSignals: string[]
  description: string
  layoutRules: string[]
}

export interface O2RecommendedComposition {
  pageType: O2PageType
  templateKey: O2PageTemplateKey
  requiredComponents: O2ComponentName[]
  optionalComponents: O2ComponentName[]
  usageNotes: string[]
}

export interface O2GenerationConstraint {
  id: string
  level: 'required' | 'recommended'
  title: string
  description: string
}

export interface O2PageGenerationSignals {
  pageType?: O2PageType
  hasTabs?: boolean
  hasFilters?: boolean
}

export interface O2PageGenerationSpec {
  templates: O2TemplateEntry[]
  compositions: O2RecommendedComposition[]
  constraints: O2GenerationConstraint[]
}

export interface O2PagePlan {
  pageType: O2PageType
  signals: Required<O2PageGenerationSignals>
  template: O2TemplateEntry
  composition: O2RecommendedComposition | null
  constraints: O2GenerationConstraint[]
}

export const o2TemplateEntries: O2TemplateEntry[] = [
  {
    key: 'template1',
    label: '模版1 / 默认页面骨架',
    componentName: 'O2BasicTemplate',
    exportName: 'O2BasicTemplate',
    alias: 'BasicTemplate',
    figmaReference: '模版1.svg',
    applicablePageTypes: ['default', 'table', 'dashboard', 'form', 'detail'],
    triggerSignals: ['普通页面', '无头部 Tab + 筛选区', '默认页面入口'],
    description: '默认页面统一走 O2BasicTemplate，保留顶部导航、左侧导航和稳定内容骨架。',
    layoutRules: [
      '优先承载普通页面、常规表格页、看板页、详情页和表单页。',
      '模版骨架、布局、颜色、字号、间距不可改动。',
      '业务内容只能在主内容区扩展，不能反向改壳层结构。',
    ],
  },
  {
    key: 'template2',
    label: '模版2 / Tab + 筛选页面骨架',
    componentName: 'O2AppLayout',
    exportName: 'O2AppLayout',
    alias: 'AppLayout',
    figmaReference: '模版2.svg',
    applicablePageTypes: ['filter-table'],
    triggerSignals: ['头部带 Tab', '头部带筛选区', '筛选表格页'],
    description: '当页面头部同时需要 Tab 和筛选区域时，必须切换到 O2AppLayout。',
    layoutRules: [
      'Tab 区、筛选区、表格区使用既有 O2 结构，不可替换为自定义壳层。',
      '筛选控件优先使用 Select、DateRangePicker、Button。',
      '默认内容区承载表格或与筛选强相关的数据内容。',
    ],
  },
]

export const o2RecommendedCompositions: O2RecommendedComposition[] = [
  {
    pageType: 'default',
    templateKey: 'template1',
    requiredComponents: ['TopNavigation', 'Breadcrumb'],
    optionalComponents: ['Button', 'Tag', 'Alert', 'EmptyState'],
    usageNotes: ['适合承载说明型页面、详情页和轻内容页。'],
  },
  {
    pageType: 'table',
    templateKey: 'template1',
    requiredComponents: ['Breadcrumb', 'Button', 'Table'],
    optionalComponents: ['SearchInput', 'Select', 'DateRangePicker', 'Tag', 'EmptyState'],
    usageNotes: ['普通表格页默认走模版1，筛选较轻时不要强行切到模版2。'],
  },
  {
    pageType: 'filter-table',
    templateKey: 'template2',
    requiredComponents: ['Tabs', 'Select', 'DateRangePicker', 'Button', 'Table'],
    optionalComponents: ['SearchInput', 'Tag', 'Alert', 'EmptyState'],
    usageNotes: ['筛选表格页是模版2的标准落点；Tab 和筛选区必须出现在头部。'],
  },
  {
    pageType: 'dashboard',
    templateKey: 'template1',
    requiredComponents: ['Breadcrumb', 'Tag'],
    optionalComponents: ['DateRangePicker', 'Table', 'Alert', 'GlobalNotice', 'EmptyState'],
    usageNotes: ['看板页默认仍走模版1，在内容区组合数据模块。'],
  },
  {
    pageType: 'form',
    templateKey: 'template1',
    requiredComponents: ['Input', 'Select', 'Button'],
    optionalComponents: ['InputGroup', 'InputSelect', 'Checkbox', 'CheckboxGroup', 'RadioButtonGroup', 'DatePicker', 'DateRangePicker'],
    usageNotes: ['表单页优先复用输入、选择、日期和提交操作组件，不新增自定义控件样式。'],
  },
  {
    pageType: 'detail',
    templateKey: 'template1',
    requiredComponents: ['Breadcrumb'],
    optionalComponents: ['Tag', 'Button', 'Dialog', 'Alert', 'Table'],
    usageNotes: ['详情页以信息编排为主，模版保持稳定，仅组织业务内容。'],
  },
]

export const o2GenerationConstraints: O2GenerationConstraint[] = [
  {
    id: 'reuse-existing-o2-components',
    level: 'required',
    title: '命中 O2 组件必须复用',
    description: '凡是场景命中现有 O2 组件，必须直接复用现有组件样式与结构。',
  },
  {
    id: 'freeze-style-structure',
    level: 'required',
    title: '组件样式与结构冻结',
    description: '组件的样式、尺寸、间距、颜色、层级结构不可改，只允许替换文案、数据和必要选项。',
  },
  {
    id: 'freeze-template-skeleton',
    level: 'required',
    title: '模版骨架不可回改',
    description: '模版1和模版2的骨架、布局、头部结构、导航结构不可改，只能在内容区填充业务内容。',
  },
  {
    id: 'template-routing-first',
    level: 'required',
    title: '先选模版再排内容',
    description: '开始生成页面时，必须先根据页面类型和信号选择模版，再组合组件，不得跳过路由判断。',
  },
  {
    id: 'filter-table-use-template2',
    level: 'required',
    title: 'Tab + 筛选页必须走模版2',
    description: '头部带 Tab 和筛选区的页面，统一使用 O2AppLayout。',
  },
  {
    id: 'time-range-use-standard-component',
    level: 'required',
    title: '时间范围筛选统一复用标准组件',
    description: '时间范围筛选、日期区间选择、时间范围选择器场景统一复用当前 O2 标准 DateRangePicker。',
  },
  {
    id: 'prefer-o2-composition',
    level: 'recommended',
    title: '优先按推荐组合组织页面',
    description: '优先使用模板 + 组件组合矩阵来拼装页面，减少重复造轮子和样式偏移。',
  },
]

export const o2PageGenerationSpec: O2PageGenerationSpec = {
  templates: o2TemplateEntries,
  compositions: o2RecommendedCompositions,
  constraints: o2GenerationConstraints,
}

export const resolveO2Template = ({
  pageType = 'default',
  hasTabs = false,
  hasFilters = false,
}: O2PageGenerationSignals = {}): O2TemplateEntry => {
  if (pageType === 'filter-table' || (hasTabs && hasFilters)) {
    return o2TemplateEntries.find((entry) => entry.key === 'template2') as O2TemplateEntry
  }

  return o2TemplateEntries.find((entry) => entry.key === 'template1') as O2TemplateEntry
}

export const getO2RecommendedComposition = (pageType: O2PageType) => {
  return o2RecommendedCompositions.find((item) => item.pageType === pageType) ?? null
}

export const createO2PagePlan = (signals: O2PageGenerationSignals = {}): O2PagePlan => {
  const normalizedSignals: Required<O2PageGenerationSignals> = {
    pageType: signals.pageType ?? 'default',
    hasTabs: signals.hasTabs ?? false,
    hasFilters: signals.hasFilters ?? false,
  }

  return {
    pageType: normalizedSignals.pageType,
    signals: normalizedSignals,
    template: resolveO2Template(normalizedSignals),
    composition: getO2RecommendedComposition(normalizedSignals.pageType),
    constraints: o2GenerationConstraints,
  }
}
