interface TableHeaderLabelProps {
  children: React.ReactNode
}

export function TableHeaderLabel({ children }: TableHeaderLabelProps) {
  return <span className="font-cairo text-base font-bold leading-none text-center text-table-header">{children}</span>
}
