interface TableEmptyRowProps {
  colSpan: number
}

export function TableEmptyRow({ colSpan }: TableEmptyRowProps) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-12 text-center text-lg text-gray-400 font-medium font-cairo">
        Ничего не найдено
      </td>
    </tr>
  )
}
