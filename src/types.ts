export type InputField = {
  key: string
  label: string
  type: 'number' | 'slider'
  min: number
  max: number
  step: number
  default: number
  help?: string
}
export type ModuleConfig = {
  version: string
  id: string
  title: string
  currency?: string
  description: string
  ui: {
    resultCards: string[]
    chart: null | {
      type: 'line' | 'bar' | 'matrix'
      series: string[]
      xAxis?: string
      months?: number
      title: string
      categories?: string[]
    }
    showAssumptions: boolean
  }
  assumptions?: string[]
  inputs: InputField[]
  weights?: Record<string, number>
  labels?: Record<string, string>
}
