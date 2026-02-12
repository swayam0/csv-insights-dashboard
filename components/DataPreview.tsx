export default function DataPreview({ data }: { data: Record<string, unknown>[] }) {
  if (!data || data.length === 0) return null

  const columns = Object.keys(data[0])

  return (
    <div className="mt-6 border rounded-xl overflow-hidden shadow-sm bg-white">
      <div className="bg-gray-50 px-4 py-2 border-b">
        <h3 className="text-sm font-semibold text-gray-700">Data Preview (First 5 Rows)</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="table-auto border-collapse w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              {columns.map((col) => (
                <th key={col} className="border-b p-3 text-left font-medium text-gray-600 whitespace-nowrap">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.slice(0, 5).map((row: Record<string, unknown>, i: number) => (
              <tr key={i} className="hover:bg-gray-50 transition-colors">
                {columns.map((col) => (
                  <td key={col} className="p-3 text-gray-700 whitespace-nowrap">{String(row[col])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
