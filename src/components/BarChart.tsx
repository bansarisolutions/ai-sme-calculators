import { useEffect, useRef } from 'react'
import { Chart, BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'
Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend)

type Props = { title: string; labels: string[]; values: number[] }

export default function BarChart({ title, labels, values }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null)
  const chartRef = useRef<Chart | null>(null)

  useEffect(() => {
    if (!ref.current) return
    if (chartRef.current) chartRef.current.destroy()

    chartRef.current = new Chart(ref.current, {
      type: 'bar',
      data: { labels, datasets: [ { label: title, data: values } ] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: true } },
        scales: { x: { grid: { display: false } }, y: { beginAtZero: true } } }
    })
    return () => chartRef.current?.destroy()
  }, [labels, values, title])

  return (<div className="card" style={{ height: 280 }}><div className="small" style={{ marginBottom: 8 }}>{title}</div><canvas ref={ref} /></div>)
}
