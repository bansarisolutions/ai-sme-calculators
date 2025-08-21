import { InputField as InputFieldType } from '../types'

type Props = { field: InputFieldType; value: number; onChange: (val: number) => void }

export default function InputField({ field, value, onChange }: Props) {
  return (
    <div className="vstack">
      <label htmlFor={field.key}>{field.label}</label>
      <input
        id={field.key}
        type="number"
        min={field.min}
        max={field.max}
        step={field.step}
        value={Number.isFinite(value) ? value : field.default}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      {field.help && <div className="small">{field.help}</div>}
    </div>
  )
}
