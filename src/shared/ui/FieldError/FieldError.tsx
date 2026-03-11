interface FieldErrorProps {
  msg?: string
}

export default function FieldError({ msg }: FieldErrorProps) {
  if (!msg) return null
  return <p className="mt-1 text-sm text-red-500">{msg}</p>
}
