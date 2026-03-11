import { Check } from 'lucide-react'

interface TableCheckboxProps {
  checked: boolean
  onChange: () => void
}

export function TableCheckbox({ checked, onChange }: TableCheckboxProps) {
  return (
    <label className="relative inline-flex items-center h-5.5 w-5.5 cursor-pointer align-middle">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <div
        aria-hidden="true"
        className={`checkbox-table ${checked ? 'checkbox-table-checked' : ''}`}
      >
        {checked && <Check size={12} strokeWidth={3} className="text-white" />}
      </div>
    </label>
  )
}
