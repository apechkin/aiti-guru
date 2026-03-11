import type { ChangeEvent } from 'react'
import { Check } from 'lucide-react'

interface CheckboxProps {
  id?: string
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
}

export default function Checkbox({ id, checked, onChange, label }: CheckboxProps) {
  return (
    <label htmlFor={id} className="my-1 flex cursor-pointer items-center gap-2.5 select-none">
      <div className="relative h-5 w-5 shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div className={`checkbox-box ${checked ? 'checkbox-box-checked' : ''}`}>
          {checked && <Check size={12} strokeWidth={3} className="text-white" />}
        </div>
      </div>
      {label && <span className="text-base font-medium text-label">{label}</span>}
    </label>
  )
}
