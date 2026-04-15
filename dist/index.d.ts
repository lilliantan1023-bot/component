import { default as default_2 } from 'react';
import { JSX as JSX_2 } from 'react/jsx-runtime';

export declare const Alert: default_2.FC<AlertProps>;

export declare interface AlertProps extends Omit<default_2.HTMLAttributes<HTMLDivElement>, 'title'> {
    title?: default_2.ReactNode;
    description?: default_2.ReactNode;
    tone?: AlertTone;
    size?: AlertSize;
    actionText?: default_2.ReactNode;
    actionHref?: string;
    extraText?: default_2.ReactNode;
    closable?: boolean;
    closeAriaLabel?: string;
    onActionClick?: (event: default_2.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    onClose?: (event: default_2.MouseEvent<HTMLButtonElement>) => void;
}

export declare type AlertSize = 'compact' | 'regular';

export declare type AlertTone = 'info' | 'success' | 'error' | 'warning';

export declare const brand: {
    blue: {
        regular: string;
        dark: string;
        deeper: string;
    };
};

export declare const Breadcrumb: default_2.FC<BreadcrumbProps>;

export declare interface BreadcrumbItem {
    key: string;
    label: default_2.ReactNode;
    href?: string;
    disabled?: boolean;
    current?: boolean;
    onClick?: () => void;
}

export declare interface BreadcrumbProps {
    items: BreadcrumbItem[];
    currentKey?: string;
    separator?: default_2.ReactNode;
    ariaLabel?: string;
    className?: string;
    onSelect?: (item: BreadcrumbItem) => void;
}

export declare const Button: default_2.ForwardRefExoticComponent<ButtonProps & default_2.RefAttributes<HTMLButtonElement>>;

export declare const ButtonGroup: default_2.FC<ButtonGroupProps>;

export declare interface ButtonGroupProps {
    size?: ButtonSize;
    block?: boolean;
    children: default_2.ReactNode;
}

export declare interface ButtonProps extends default_2.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    theme?: ButtonTheme;
    size?: ButtonSize;
    shape?: ButtonShape;
    loading?: boolean;
    icon?: default_2.ReactNode;
    iconPosition?: 'left' | 'right';
    block?: boolean;
}

export declare type ButtonShape = 'square' | 'rounded';

export declare type ButtonSize = 'xsmall' | 'small' | 'medium' | 'large';

export declare type ButtonTheme = 'blue' | 'white' | 'gray' | 'danger';

export declare type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

export declare const Cascader: default_2.FC<CascaderProps>;

export declare interface CascaderOption {
    key: string;
    label: default_2.ReactNode;
    disabled?: boolean;
    children?: CascaderOption[];
}

export declare interface CascaderProps {
    value?: default_2.ReactNode;
    placeholder?: default_2.ReactNode;
    size?: CascaderSize;
    status?: CascaderStatus;
    disabled?: boolean;
    open?: boolean;
    defaultOpen?: boolean;
    selectedKeys?: string[];
    defaultSelectedKeys?: string[];
    options?: CascaderOption[];
    className?: string;
    dropdownClassName?: string;
    ariaLabel?: string;
    listAriaLabel?: string;
    onOpenChange?: (open: boolean) => void;
    onSelect?: (payload: CascaderSelectPayload) => void;
}

export declare interface CascaderSelectPayload {
    option: CascaderOption;
    path: CascaderOption[];
    keys: string[];
}

export declare type CascaderSize = 'large' | 'medium' | 'small';

export declare type CascaderStatus = 'default' | 'error';

export declare const Checkbox: default_2.FC<CheckboxProps>;

export declare const CheckboxGroup: default_2.FC<CheckboxGroupProps>;

export declare interface CheckboxGroupProps {
    options: CheckboxOption[];
    values?: string[];
    defaultValues?: string[];
    onChange?: (values: string[], changedOption: CheckboxOption) => void;
    className?: string;
    ariaLabel?: string;
    columns?: number;
}

export declare interface CheckboxOption {
    value: string;
    label: default_2.ReactNode;
    disabled?: boolean;
    indeterminate?: boolean;
}

export declare interface CheckboxProps {
    checked?: boolean;
    defaultChecked?: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    label?: default_2.ReactNode;
    className?: string;
    name?: string;
    value?: string;
    ariaLabel?: string;
    onChange?: (checked: boolean, event: default_2.ChangeEvent<HTMLInputElement>) => void;
}

export declare const colors: {
    neutral: {
        white: string;
        lightGray: string;
        mediumGray: string;
        deepGray: string;
        darkGray: string;
        black: string;
    };
    functional: {
        success: string;
        warning: string;
        error: string;
        info: string;
    };
};

export declare const createO2PagePlan: (signals?: O2PageGenerationSignals) => O2PagePlan;

export declare const DatePicker: default_2.FC<DatePickerProps>;

declare interface DatePickerBaseProps {
    placeholder?: default_2.ReactNode;
    size?: DatePickerSize;
    status?: DatePickerStatus;
    disabled?: boolean;
    open?: boolean;
    defaultOpen?: boolean;
    className?: string;
    dropdownClassName?: string;
    ariaLabel?: string;
    calendarAriaLabel?: string;
    onOpenChange?: (open: boolean) => void;
}

export declare interface DatePickerProps extends DatePickerBaseProps {
    selectedDate?: Date | null;
    defaultSelectedDate?: Date | null;
    onSelect?: (date: Date) => void;
}

export declare type DatePickerSize = 'large' | 'medium' | 'small';

export declare type DatePickerStatus = 'default' | 'error';

export declare const DateRangePicker: default_2.FC<DateRangePickerProps>;

export declare interface DateRangePickerProps extends Omit<DatePickerBaseProps, 'placeholder'> {
    startPlaceholder?: default_2.ReactNode;
    endPlaceholder?: default_2.ReactNode;
    startDate?: Date | null;
    endDate?: Date | null;
    defaultStartDate?: Date | null;
    defaultEndDate?: Date | null;
    onSelect?: (value: DateRangeValue) => void;
}

export declare interface DateRangeValue {
    startDate: Date | null;
    endDate: Date | null;
}

export declare const Dialog: default_2.FC<DialogProps>;

export declare interface DialogProps extends Omit<default_2.HTMLAttributes<HTMLDivElement>, 'title'> {
    open?: boolean;
    inline?: boolean;
    title?: default_2.ReactNode;
    description?: default_2.ReactNode;
    children?: default_2.ReactNode;
    width?: number | string;
    showClose?: boolean;
    footer?: default_2.ReactNode | null;
    cancelText?: default_2.ReactNode;
    confirmText?: default_2.ReactNode;
    closeAriaLabel?: string;
    cancelAriaLabel?: string;
    confirmAriaLabel?: string;
    onClose?: (event: default_2.MouseEvent<HTMLButtonElement>) => void;
    onCancel?: (event: default_2.MouseEvent<HTMLButtonElement>) => void;
    onConfirm?: (event: default_2.MouseEvent<HTMLButtonElement>) => void;
}

declare type DimensionValue = number | string;

export declare const EmptyState: default_2.FC<EmptyStateProps>;

export declare type EmptyStateAlign = 'center' | 'left';

export declare interface EmptyStateProps {
    title?: default_2.ReactNode;
    description?: default_2.ReactNode;
    illustration?: default_2.ReactNode;
    primaryAction?: default_2.ReactNode;
    secondaryAction?: default_2.ReactNode;
    footer?: default_2.ReactNode;
    align?: EmptyStateAlign;
    size?: EmptyStateSize;
    className?: string;
    assetSrc?: string;
    alt?: string;
    onPrimaryActionClick?: () => void;
    primaryActionAriaLabel?: string;
}

export declare type EmptyStateSize = 'medium' | 'large';

export declare const findBreadcrumbItem: (items: BreadcrumbItem[], key: string) => BreadcrumbItem | null;

export declare const findTabsItem: (items: TabsItem[], key: string) => TabsItem | null;

export declare const findTopNavigationItem: (items: TopNavigationItem[], key: string) => TopNavigationItem | null;

export declare const findTreeBranchItem: (items: TreeBranchItem[], key: string) => TreeBranchItem | null;

export declare const getO2RecommendedComposition: (pageType: O2PageType) => O2RecommendedComposition | null;

export declare const GlobalNotice: default_2.FC<GlobalNoticeProps>;

export declare interface GlobalNoticeProps extends default_2.HTMLAttributes<HTMLDivElement> {
    tone?: GlobalNoticeTone;
    message: default_2.ReactNode;
    closable?: boolean;
    width?: number | string;
    closeAriaLabel?: string;
    onClose?: (event: default_2.MouseEvent<HTMLButtonElement>) => void;
}

export declare type GlobalNoticeTone = 'error' | 'warning' | 'success' | 'info' | 'loading';

export declare const Input: default_2.ForwardRefExoticComponent<InputProps & default_2.RefAttributes<InputElement>>;

export declare const InputAddon: default_2.ForwardRefExoticComponent<InputAddonProps & default_2.RefAttributes<HTMLSpanElement>>;

export declare type InputAddonAlign = 'start' | 'center';

export declare interface InputAddonProps extends default_2.HTMLAttributes<HTMLSpanElement> {
    caret?: boolean;
    width?: DimensionValue;
    tone?: InputAddonTone;
    align?: InputAddonAlign;
    selected?: boolean;
}

export declare type InputAddonTone = 'default' | 'filled';

declare type InputElement = HTMLInputElement | HTMLTextAreaElement;

export declare const InputGroup: default_2.ForwardRefExoticComponent<InputGroupProps & default_2.RefAttributes<HTMLDivElement>>;

export declare interface InputGroupProps extends Omit<default_2.HTMLAttributes<HTMLDivElement>, 'children'> {
    children: default_2.ReactElement<InputProps>;
    size?: InputSize;
    status?: InputStatus;
    disabled?: boolean;
    block?: boolean;
    before?: default_2.ReactNode;
    after?: default_2.ReactNode;
    inputWidth?: DimensionValue;
}

export declare interface InputProps extends Omit<default_2.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix' | 'onChange' | 'onFocus' | 'onBlur' | 'value' | 'defaultValue'> {
    size?: InputSize;
    status?: InputStatus;
    prefix?: default_2.ReactNode;
    suffix?: default_2.ReactNode;
    errorText?: default_2.ReactNode;
    block?: boolean;
    allowClear?: boolean;
    onClear?: () => void;
    multiline?: boolean;
    rows?: number;
    resize?: default_2.CSSProperties['resize'];
    value?: default_2.InputHTMLAttributes<HTMLInputElement>['value'];
    defaultValue?: default_2.InputHTMLAttributes<HTMLInputElement>['defaultValue'];
    onChange?: default_2.ChangeEventHandler<InputElement>;
    onFocus?: default_2.FocusEventHandler<InputElement>;
    onBlur?: default_2.FocusEventHandler<InputElement>;
}

export declare const InputSelect: default_2.FC<InputSelectProps>;

export declare interface InputSelectProps extends Omit<SelectProps, 'size' | 'status' | 'className'> {
    width?: DimensionValue;
    size?: InputSize;
    status?: InputStatus;
    className?: string;
    selectClassName?: string;
    style?: default_2.CSSProperties;
}

export declare type InputSize = 'small' | 'medium' | 'large';

export declare type InputStatus = 'default' | 'error' | 'warning' | 'success';

export declare const MonthPicker: default_2.FC<MonthPickerProps>;

export declare interface MonthPickerProps extends DatePickerBaseProps {
    selectedMonth?: Date | null;
    defaultSelectedMonth?: Date | null;
    onSelect?: (date: Date) => void;
}

declare const O2AppLayout: default_2.FC<O2AppLayoutProps>;
export { O2AppLayout as AppLayout }
export { O2AppLayout }

export declare interface O2AppLayoutProps {
    children?: default_2.ReactNode;
    className?: string;
    tabs?: TabsItem[];
    filters?: default_2.ReactNode;
    activeTopKey?: string;
    defaultActiveTopKey?: string;
    activeSideKey?: string;
    defaultActiveSideKey?: string;
    activeTabKey?: string;
    defaultActiveTabKey?: string;
    onTopItemChange?: (key: string) => void;
    onSideItemChange?: (key: string) => void;
    onTabChange?: (item: TabsItem) => void;
}

declare const O2BasicTemplate: default_2.FC<O2BasicTemplateProps>;
export { O2BasicTemplate as BasicTemplate }
export { O2BasicTemplate }

export declare interface O2BasicTemplateProps {
    children?: default_2.ReactNode;
    className?: string;
    activeTopKey?: string;
    defaultActiveTopKey?: string;
    activeSideKey?: string;
    defaultActiveSideKey?: string;
    onTopItemChange?: (key: string) => void;
    onSideItemChange?: (key: string) => void;
}

export declare type O2ComponentName = 'Alert' | 'Breadcrumb' | 'Button' | 'Checkbox' | 'CheckboxGroup' | 'DatePicker' | 'DateRangePicker' | 'Dialog' | 'EmptyState' | 'GlobalNotice' | 'Input' | 'InputGroup' | 'InputSelect' | 'RadioButtonGroup' | 'SearchInput' | 'Select' | 'Table' | 'Tabs' | 'Tag' | 'TopNavigation' | 'TreeBranch';

export declare interface O2GenerationConstraint {
    id: string;
    level: 'required' | 'recommended';
    title: string;
    description: string;
}

export declare const o2GenerationConstraints: O2GenerationConstraint[];

export declare interface O2PageGenerationSignals {
    pageType?: O2PageType;
    hasTabs?: boolean;
    hasFilters?: boolean;
}

export declare interface O2PageGenerationSpec {
    templates: O2TemplateEntry[];
    compositions: O2RecommendedComposition[];
    constraints: O2GenerationConstraint[];
}

export declare const o2PageGenerationSpec: O2PageGenerationSpec;

export declare interface O2PagePlan {
    pageType: O2PageType;
    signals: Required<O2PageGenerationSignals>;
    template: O2TemplateEntry;
    composition: O2RecommendedComposition | null;
    constraints: O2GenerationConstraint[];
}

export declare const O2PageScaffold: default_2.FC<O2PageScaffoldProps>;

export declare interface O2PageScaffoldProps extends O2PageGenerationSignals {
    children?: default_2.ReactNode;
    className?: string;
    activeTopKey?: string;
    defaultActiveTopKey?: string;
    activeSideKey?: string;
    defaultActiveSideKey?: string;
    activeTabKey?: string;
    defaultActiveTabKey?: string;
    tabs?: O2AppLayoutProps['tabs'];
    filters?: default_2.ReactNode;
    onTopItemChange?: (key: string) => void;
    onSideItemChange?: (key: string) => void;
    onTabChange?: O2AppLayoutProps['onTabChange'];
}

export declare interface O2PageScaffoldResolvedProps {
    pageType: O2PageType;
    plan: O2PagePlan;
}

export declare type O2PageTemplateKey = 'template1' | 'template2';

export declare type O2PageType = 'default' | 'table' | 'filter-table' | 'dashboard' | 'form' | 'detail';

export declare interface O2RecommendedComposition {
    pageType: O2PageType;
    templateKey: O2PageTemplateKey;
    requiredComponents: O2ComponentName[];
    optionalComponents: O2ComponentName[];
    usageNotes: string[];
}

export declare const o2RecommendedCompositions: O2RecommendedComposition[];

export declare type O2TemplateComponentName = 'O2BasicTemplate' | 'O2AppLayout';

export declare const o2TemplateEntries: O2TemplateEntry[];

export declare interface O2TemplateEntry {
    key: O2PageTemplateKey;
    label: string;
    componentName: O2TemplateComponentName;
    exportName: 'O2BasicTemplate' | 'O2AppLayout';
    alias: 'BasicTemplate' | 'AppLayout';
    figmaReference: '模版1.svg' | '模版2.svg';
    applicablePageTypes: O2PageType[];
    triggerSignals: string[];
    description: string;
    layoutRules: string[];
}

export declare const RadioButtonGroup: default_2.FC<RadioButtonGroupProps>;

export declare interface RadioButtonGroupProps {
    options: RadioButtonOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (option: RadioButtonOption) => void;
    className?: string;
    variant?: RadioButtonGroupVariant;
    ariaLabel?: string;
}

export declare type RadioButtonGroupVariant = 'outlined' | 'filled';

export declare interface RadioButtonOption {
    value: string;
    label: string;
    icon?: default_2.ReactNode;
    count?: number;
    badge?: default_2.ReactNode;
    disabled?: boolean;
}

export declare const radius: {
    s: number;
    m: number;
    l: number;
    xl: number;
    '2xl': number;
    full: number;
};

export declare const resolveO2PagePlan: (signals?: O2PageGenerationSignals) => O2PagePlan;

export declare const resolveO2Template: ({ pageType, hasTabs, hasFilters, }?: O2PageGenerationSignals) => O2TemplateEntry;

export declare const SearchInput: default_2.ForwardRefExoticComponent<SearchInputProps & default_2.RefAttributes<HTMLInputElement>>;

export declare type SearchInputIconPosition = 'start' | 'end';

export declare interface SearchInputProps extends Omit<default_2.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
    variant?: SearchInputVariant;
    iconPosition?: SearchInputIconPosition;
    block?: boolean;
}

export declare type SearchInputVariant = 'outline' | 'underline';

export declare const Select: default_2.FC<SelectProps>;

export declare interface SelectOption {
    key: string;
    label: default_2.ReactNode;
    disabled?: boolean;
    divider?: boolean;
    withCheckbox?: boolean;
    checked?: boolean;
}

export declare interface SelectProps {
    value?: default_2.ReactNode;
    placeholder?: default_2.ReactNode;
    size?: SelectSize;
    status?: SelectStatus;
    disabled?: boolean;
    open?: boolean;
    defaultOpen?: boolean;
    selectedKey?: string;
    defaultSelectedKey?: string;
    options?: SelectOption[];
    className?: string;
    dropdownClassName?: string;
    ariaLabel?: string;
    listAriaLabel?: string;
    onOpenChange?: (open: boolean) => void;
    onSelect?: (option: SelectOption) => void;
}

export declare type SelectSize = 'large' | 'medium' | 'small';

export declare type SelectStatus = 'default' | 'error';

export declare const spacing: {
    xs: number;
    sm: number;
    m: number;
    l: number;
    xl: number;
    '2xl': number;
    '3xl': number;
    '4xl': number;
};

export declare function Table<Row extends Record<string, unknown>>({ columns, data, rowKey, width, ariaLabel, emptyText, className, pagination, style, ...rest }: TableProps<Row>): JSX_2.Element;

export declare type TableAlign = 'left' | 'center' | 'right';

export declare interface TableColumn<Row extends Record<string, unknown>> {
    key: string;
    title: default_2.ReactNode;
    width?: number | string;
    align?: TableAlign;
    className?: string;
    headerClassName?: string;
    render?: (row: Row, rowIndex: number) => default_2.ReactNode;
}

export declare type TablePaginationItem = number | 'ellipsis';

export declare interface TablePaginationProps {
    total?: number;
    pageSize?: number;
    totalPages?: number;
    currentPage?: number;
    defaultCurrentPage?: number;
    pageItems?: readonly TablePaginationItem[];
    summaryText?: default_2.ReactNode;
    pageSizeText?: default_2.ReactNode;
    jumpLabel?: default_2.ReactNode;
    jumpValue?: string | number;
    jumpSuffixText?: default_2.ReactNode;
    showQuickJumper?: boolean;
    onPageChange?: (page: number) => void;
    onJump?: (page: number) => void;
}

export declare interface TableProps<Row extends Record<string, unknown>> extends Omit<default_2.HTMLAttributes<HTMLDivElement>, 'children'> {
    columns: Array<TableColumn<Row>>;
    data: Row[];
    rowKey?: keyof Row | ((row: Row, rowIndex: number) => string | number);
    width?: number | string;
    ariaLabel?: string;
    emptyText?: default_2.ReactNode;
    pagination?: TablePaginationProps;
}

export declare function TableRowIndicator({ type, checked, expanded, className, ...rest }: TableRowIndicatorProps): JSX_2.Element;

export declare interface TableRowIndicatorProps extends default_2.HTMLAttributes<HTMLSpanElement> {
    type: TableRowIndicatorType;
    checked?: boolean;
    expanded?: boolean;
}

export declare type TableRowIndicatorType = 'expand' | 'checkbox' | 'radio';

export declare function TableStatus({ children, tone, className, ...rest }: TableStatusProps): JSX_2.Element;

export declare interface TableStatusProps extends default_2.HTMLAttributes<HTMLSpanElement> {
    children?: default_2.ReactNode;
    tone?: TableStatusTone;
}

export declare type TableStatusTone = 'error' | 'success' | 'warning' | 'info' | 'neutral';

export declare const Tabs: default_2.FC<TabsProps>;

export declare interface TabsItem {
    key: string;
    label: default_2.ReactNode;
    icon?: default_2.ReactNode;
    disabled?: boolean;
}

export declare interface TabsProps {
    items: TabsItem[];
    activeKey?: string;
    defaultActiveKey?: string;
    variant?: TabsVariant;
    ariaLabel?: string;
    className?: string;
    onSelect?: (item: TabsItem) => void;
}

export declare type TabsVariant = 'primary' | 'secondary';

export declare const Tag: default_2.ForwardRefExoticComponent<TagProps & default_2.RefAttributes<HTMLSpanElement>>;

export declare interface TagProps extends Omit<default_2.HTMLAttributes<HTMLSpanElement>, 'children'> {
    children?: default_2.ReactNode;
    variant?: TagVariant;
    tone?: TagTone;
    size?: TagSize;
    icon?: default_2.ReactNode;
    closable?: boolean;
    onClose?: (event: default_2.MouseEvent<HTMLButtonElement>) => void;
    closeAriaLabel?: string;
}

export declare type TagSize = 'large' | 'medium' | 'small' | 'xsmall';

export declare type TagTone = 'neutral' | 'blue' | 'green' | 'yellow' | 'red';

export declare type TagVariant = 'solid' | 'outline';

export declare const Tooltip: default_2.FC<TooltipProps>;

export declare type TooltipPlacement = 'top' | 'right' | 'bottom' | 'left';

export declare interface TooltipProps {
    content: default_2.ReactNode;
    children?: default_2.ReactNode;
    placement?: TooltipPlacement;
    open?: boolean;
    defaultOpen?: boolean;
    disabled?: boolean;
    className?: string;
    contentClassName?: string;
    maxWidth?: number | string;
    iconButtonAriaLabel?: string;
    onOpenChange?: (open: boolean) => void;
}

export declare const TopNavigation: default_2.FC<TopNavigationProps>;

export declare interface TopNavigationAction {
    key: string;
    icon: default_2.ReactNode;
    label?: string;
    onClick?: () => void;
}

export declare interface TopNavigationItem {
    key: string;
    label: string;
    icon?: default_2.ReactNode;
    count?: number;
    disabled?: boolean;
    onClick?: () => void;
}

export declare interface TopNavigationProps {
    logo?: default_2.ReactNode;
    items: TopNavigationItem[];
    activeKey?: string;
    actions?: TopNavigationAction[];
    user?: TopNavigationUser;
    workspaceName?: string;
    locale?: string;
    ariaLabel?: string;
    onSelect?: (item: TopNavigationItem) => void;
    className?: string;
}

export declare interface TopNavigationUser {
    name: string;
    displayName?: string;
    avatar?: default_2.ReactNode;
    onClick?: () => void;
}

export declare const TreeBranch: default_2.FC<TreeBranchProps>;

export declare interface TreeBranchItem {
    key: string;
    label: default_2.ReactNode;
    kind?: TreeBranchItemKind;
    icon?: default_2.ReactNode;
    disabled?: boolean;
    defaultExpanded?: boolean;
    className?: string;
    children?: TreeBranchItem[];
}

export declare type TreeBranchItemKind = 'text' | 'folder';

export declare interface TreeBranchProps {
    items: TreeBranchItem[];
    activeKey?: string;
    defaultActiveKey?: string;
    expandedKeys?: string[];
    defaultExpandedKeys?: string[];
    ariaLabel?: string;
    className?: string;
    onSelect?: (item: TreeBranchItem) => void;
    onExpandedChange?: (expandedKeys: string[]) => void;
}

export declare const typography: {
    fontFamily: string;
    fontSize: {
        xs: number;
        sm: number;
        m: number;
        l: number;
        xl: number;
        '2xl': number;
        '3xl': number;
    };
    fontWeight: {
        regular: number;
        medium: number;
        semibold: number;
        bold: number;
    };
    lineHeight: {
        sm: number;
        m: number;
        l: number;
    };
};

export declare const YearPicker: default_2.FC<YearPickerProps>;

export declare interface YearPickerProps extends DatePickerBaseProps {
    selectedYear?: Date | null;
    defaultSelectedYear?: Date | null;
    onSelect?: (date: Date) => void;
}

export { }
