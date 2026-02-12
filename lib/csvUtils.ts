import { DatasetSummary, NumericStats } from "@/types"

export function generateDatasetSummary(data: Record<string, unknown>[]): DatasetSummary | null {
  if (!data || data.length === 0) return null

  const columns = Object.keys(data[0])
  const rowCount = data.length

  const numericStats: { [column: string]: NumericStats } = {}
  const categoryStats: { [column: string]: [string, number][] } = {}

  columns.forEach((col) => {
    const values = data.map((row) => row[col])
    const numbers = values
      .map((v) => parseFloat(v as string))
      .filter((v) => !isNaN(v))

    if (numbers.length > 0) {
      numericStats[col] = {
        mean:
          numbers.reduce((a, b) => a + b, 0) / numbers.length,
        min: Math.min(...numbers),
        max: Math.max(...numbers),
      }
    } else {
      const freq: { [key: string]: number } = {}
      values.forEach((v) => {
        const strVal = String(v);
        if (v !== null && v !== undefined && strVal !== "") {
          freq[strVal] = (freq[strVal] || 0) + 1
        }
      })
      categoryStats[col] = Object.entries(freq)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
    }
  })

  return {
    rowCount,
    columns,
    numericStats,
    categoryStats,
    sampleRows: data.slice(0, 5),
  }
}
