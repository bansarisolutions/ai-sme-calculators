import { useEffect, useMemo, useState } from 'react'

// Configs
import roi from './config/roi.json'
import compliance from './config/compliance.json'
import readiness from './config/readiness.json'
import earnedValue from './config/earnedValue.json'
import riskHeat from './config/riskHeat.json'

// Compute
import { computeROI, fmtCurrency, fmtNumber, fmtPercent } from './compute/computeROI'
import { computeCompliance } from './compute/computeCompliance'
import { computeReadiness } from './compute/computeReadiness'
import { computeEarnedValue } from './compute/computeEarnedValue'
import { computeRiskHeat } from './compute/computeRiskHeat'

// UI
import InputField from './components/InputField'
import ResultCard from './components/ResultCard'
import SimpleLineChart from './components/SimpleLineChart'
import BarChart from './components/BarChart'
import MatrixChart from './components/MatrixChart'

type ModuleId = 'roi' | 'compliance' | 'readiness' | 'earnedValue' | 'riskHeat'
const MODULES: Record<ModuleId, any> = { roi, compliance, readiness, earnedValue, riskHeat }
const COMPUTE: Record<ModuleId, (inputs: Record<string, number>) => Record<string, any>> = {
  roi: computeROI as any,
  compliance: computeCompliance,
  readiness: computeReadiness,
  earnedValue: computeEarnedValue,
  riskHeat: computeRiskHeat
}

const formatValue = (k: string, v: number, currency = 'USD') => {
  const key = k.toLowerCase()
  if (key.includes('percent') || key.endsWith('pct') || key === 'roi' || key.includes('cpi') || key.includes('spi')) return fmtPercent(v)
  if (key.includes('cost') || key.includes('benefit') || key.includes('value') || key.includes('variance') || key.includes('eac'))
    return fmtCurrency(v, currency)
  return fmtNumber(v)
}

export default function App() {
  const [moduleId, setModuleId] = useState<ModuleId>('roi')
  const cfg = MODULES[moduleId]

  const [inputs, setInputs] = useState<Record<string, number>>({})
  useEffect(() => {
    const init: Record<string, number> = {}
    cfg.inputs?.forEach((f: any) => (init[f.key] = f.default))
    setInputs(init)
  }, [moduleId])

  const results = useMemo(() => COMPUTE[moduleId]?.(inputs) ?? {}, [moduleId, inputs])
  const months = Number(inputs.pilotMonths ?? 12)

  return (
    <div className="container">
      <div className="module-switcher">
        <label className="small" style={{ marginRight: 8 }}>Calculator:</label>
        <select value={moduleId} onChange={(e) => setModuleId(e.target.value as ModuleId)}>
          <option value="roi">ROI</option>
          <option value="compliance">Compliance</option>
          <option value="readiness">Readiness</option>
          <option value="earnedValue">Earned Value</option>
          <option value="riskHeat">Risk & Change Orders</option>
        </select>
      </div>

      <h1 style={{ marginBottom: 8 }}>{cfg.title}</h1>
      {cfg.description && <div className="small" style={{ marginBottom: 20 }}>{cfg.description}</div>}

      <div className="grid">
        {/* Left: Inputs */}
        <div className="card vstack">
          {cfg.inputs?.map((f: any) => (
            <InputField
              key={f.key}
              field={f}
              value={inputs[f.key] ?? f.default}
              onChange={(val) => setInputs((s) => ({ ...s, [f.key]: val }))}
            />
          ))}
        </div>

        {/* Right: Results + Charts */}
        <div className="vstack" style={{ gap: 16 }}>
          {cfg.ui?.resultCards && (
            <div className="result-grid">
              {cfg.ui.resultCards.map((key: string) => {
                const raw = results[key]
                const pretty = typeof raw === 'number'
                  ? formatValue(key, raw, cfg.currency || 'USD')
                  : String(raw ?? '—')
                const pos = typeof raw === 'number' ? raw >= 0 : undefined
                const neg = typeof raw === 'number' ? raw < 0 : undefined
                const title = (cfg.labels && cfg.labels[key]) || key.replace(/([A-Z])/g, ' $1').trim()
                return <ResultCard key={key} title={title} value={pretty} positive={pos} negative={neg} />
              })}
            </div>
          )}

          {/* ROI line chart */}
          {moduleId === 'roi' && cfg.ui?.chart?.type === 'line' && (
            <SimpleLineChart
              title={cfg.ui.chart.title}
              months={months}
              seriesA={results.monthlySavings || []}
              seriesB={results.monthlyCost || []}
              labelA="Net Benefit / Month"
              labelB="Cost / Month"
            />
          )}

          {/* Compliance bar chart */}
          {moduleId === 'compliance' && cfg.ui?.chart?.type === 'bar' && (
            <BarChart
              title={cfg.ui.chart.title}
              labels={['Avoided Costs', 'Hours Saved']}
              values={[results.avoidedCosts ?? 0, results.hoursSaved ?? 0]}
            />
          )}

          {/* Earned Value line chart (simple dual-line example) */}
          {moduleId === 'earnedValue' && cfg.ui?.chart?.type === 'line' && (
            <SimpleLineChart
              title={cfg.ui.chart.title}
              months={3}
              seriesA={[results.pv ?? 0, results.ev ?? 0, results.ac ?? 0]}
              seriesB={[results.ev ?? 0, results.ac ?? 0, results.pv ?? 0]}
              labelA="Series 1"
              labelB="Series 2"
            />
          )}

          {/* Risk heat map */}
          {moduleId === 'riskHeat' && cfg.ui?.chart?.type === 'matrix' && (
            <MatrixChart title={cfg.ui.chart.title} cells={results.cells || []} />
          )}

          {cfg.ui?.showAssumptions && cfg.assumptions && (
            <div className="card">
              <div className="small"><strong>Assumptions</strong></div>
              <ul className="small">
                {cfg.assumptions.map((a: string, i: number) => <li key={i}>{a}</li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
