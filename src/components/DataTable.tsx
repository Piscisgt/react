type DataTableProps<T> = {
  data: T[]
  columns: {
    key: keyof T
    title: string
  }[]
}

export function DataTable<T>({
  data,
  columns
}: DataTableProps<T>) {
  return (
    <table border={1}>
      <thead>
        <tr>
          {columns.map(column => (
            <th key={String(column.key)}>
              {column.title}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            {columns.map(column => (
              <td key={String(column.key)}>
                {String(row[column.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}