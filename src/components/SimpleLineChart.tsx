import { useEffect, useRef } from 'react'
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Legend, Tooltip } from 'chart.js'
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Legend, Tooltip)

type Props = { title: string; months: number; seriesA: number[]; seriesB: number[]; labelA?: string; labelB?: string }

export default function SimpleLineChart({ title, months, seriesA, seriesB, labelA='Series A', labelB='Series B' }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null)
  const chartRef = useRef<Chart | null>(null)

  useEffect(() => {
    if (!ref.current) return
    if (chartRef.current) chartRef.current.destroy()

    const labels = Array.from({ length: months }, (_, i) => `M${i + 1}`)

    chartRef.current = new Chart(ref.current, {
      type: 'line',
      data: { labels, datasets: [ { label: labelA, data: seriesA }, { label: labelB, data: seriesB } ] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true }, tooltip: { enabled: true } },
        scales: { x: { grid: { display: false } }, y: { beginAtZero: true } } }
    })
    return () => chartRef.current?.destroy()
  }, [months, seriesA, seriesB, labelA, labelB])

  return (<div className="card" style={{ height: 280 }}><div className="small" style={{ marginBottom: 8 }}>{title}</div><canvas ref={ref} /></div>)
}
