import type { ReactNode, ChangeEvent } from 'react'
import { FieldError } from '@/shared/ui/FieldError'

interface FormFieldProps {
  id: string
  label: string
  type?: string
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  error?: string
  placeholder?: string
  leftIcon: ReactNode
  rightSlot?: ReactNode
}

export function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  leftIcon,
  rightSlot,
}: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <div className="relative">
        <span className="input-icon-left">{leftIcon}</span>
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`form-input ${error ? 'border-red-400' : 'focus:border-indigo-500'}`}
        />
        {rightSlot}
      </div>
      <FieldError msg={error} />
    </div>
  )
}
