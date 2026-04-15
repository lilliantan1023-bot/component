import React from 'react'
import { O2AppLayout, type O2AppLayoutProps } from '../components/O2AppLayout/O2AppLayout'
import { O2BasicTemplate, type O2BasicTemplateProps } from '../components/O2FixedMasterLayout/O2FixedMasterLayout'
import {
  createO2PagePlan,
  type O2PageGenerationSignals,
  type O2PagePlan,
  type O2PageType,
} from './o2-page-generation'

export interface O2PageScaffoldProps extends O2PageGenerationSignals {
  children?: React.ReactNode
  className?: string
  activeTopKey?: string
  defaultActiveTopKey?: string
  activeSideKey?: string
  defaultActiveSideKey?: string
  activeTabKey?: string
  defaultActiveTabKey?: string
  tabs?: O2AppLayoutProps['tabs']
  filters?: React.ReactNode
  onTopItemChange?: (key: string) => void
  onSideItemChange?: (key: string) => void
  onTabChange?: O2AppLayoutProps['onTabChange']
}

export interface O2PageScaffoldResolvedProps {
  pageType: O2PageType
  plan: O2PagePlan
}

const buildBasicTemplateProps = ({
  children,
  className,
  activeTopKey,
  defaultActiveTopKey,
  activeSideKey,
  defaultActiveSideKey,
  onTopItemChange,
  onSideItemChange,
}: O2PageScaffoldProps): O2BasicTemplateProps => ({
  children,
  className,
  activeTopKey,
  defaultActiveTopKey,
  activeSideKey,
  defaultActiveSideKey,
  onTopItemChange,
  onSideItemChange,
})

const buildAppLayoutProps = ({
  children,
  className,
  tabs,
  filters,
  activeTopKey,
  defaultActiveTopKey,
  activeSideKey,
  defaultActiveSideKey,
  activeTabKey,
  defaultActiveTabKey,
  onTopItemChange,
  onSideItemChange,
  onTabChange,
}: O2PageScaffoldProps): O2AppLayoutProps => ({
  children,
  className,
  tabs,
  filters,
  activeTopKey,
  defaultActiveTopKey,
  activeSideKey,
  defaultActiveSideKey,
  activeTabKey,
  defaultActiveTabKey,
  onTopItemChange,
  onSideItemChange,
  onTabChange,
})

export const resolveO2PagePlan = (signals: O2PageGenerationSignals = {}): O2PagePlan => {
  return createO2PagePlan(signals)
}

export const O2PageScaffold: React.FC<O2PageScaffoldProps> = (props) => {
  const plan = resolveO2PagePlan({
    pageType: props.pageType,
    hasTabs: props.hasTabs,
    hasFilters: props.hasFilters,
  })

  if (plan.template.key === 'template2') {
    return <O2AppLayout {...buildAppLayoutProps(props)} />
  }

  return <O2BasicTemplate {...buildBasicTemplateProps(props)} />
}
