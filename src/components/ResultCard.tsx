type Props = { title: string; value: string; positive?: boolean; negative?: boolean }

export default function ResultCard({ title, value, positive, negative }: Props) {
  const cls = 'value ' + (positive ? 'positive' : negative ? 'negative' : '')
  return (
    <div className="result">
      <div className="title">{title}</div>
      <div className={cls}>{value}</div>
    </div>
  )
}
