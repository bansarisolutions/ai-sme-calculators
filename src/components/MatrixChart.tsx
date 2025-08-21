import { useEffect, useRef } from 'react'
import { Chart, Tooltip, Legend, Title, LinearScale, CategoryScale } from 'chart.js'
import { MatrixController, MatrixElement } from 'chartjs-chart-matrix'
Chart.register(MatrixController, MatrixElement, Tooltip, Legend, Title, LinearScale, CategoryScale)

type Cell = { x: number; y: number; v: number }
type Props = { title: string; cells: Cell[] }

export default function MatrixChart({ title, cells }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null)
  const chartRef = useRef<Chart | null>(null)

  useEffect(() => {
    if (!ref.current) return
    if (chartRef.current) chartRef.current.destroy()

    chartRef.current = new Chart(ref.current, {
      type: 'matrix' as any,
      data: { datasets: [{
        label: 'Risk Heat Map',
        data: cells,
        backgroundColor(ctx) {
          const value = (ctx.raw as any).v
          if (value > 15) return 'rgba(239,118,122,0.85)'
          if (value > 8) return 'rgba(255,200,0,0.85)'
          return 'rgba(121,210,157,0.85)'
        },
        width: () => 40, height: () => 40
      }] },
      options: {
        scales: {
          x: { min: 1, max: 5, ticks: { stepSize: 1 }, title: { display: true, text: 'Likelihood' } },
          y: { min: 1, max: 5, ticks: { stepSize: 1 }, title: { display: true, text: 'Impact' } }
        },
        plugins: { legend: { display: false }, tooltip: { enabled: true }, title: { display: true, text: title } }
      }
    })
    return () => chartRef.current?.destroy()
  }, [cells, title])

  return (<div className="card" style={{ height: 300 }}><canvas ref={ref} /></div>)
}
