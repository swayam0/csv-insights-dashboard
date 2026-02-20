import { DatasetSummary, NumericStats, Trend, Anomaly, Correlation } from "@/types"

function calculateTrends(data: Record<string, unknown>[], columns: string[]): Trend[] {
  const trends: Trend[] = []
  const dateCol = columns.find(col => {
    const val = String(data[0]?.[col])
    return !isNaN(Date.parse(val)) && val.includes('-') // Simple date detection
  })

  if (!dateCol) return []

  const numericCols = columns.filter(col => {
    const val = parseFloat(data[0]?.[col] as string)
    return !isNaN(val)
  })

  numericCols.forEach(col => {
    const sortedData = [...data].sort((a, b) => 
      Date.parse(a[dateCol] as string) - Date.parse(b[dateCol] as string)
    )
    
    const first = parseFloat(sortedData[0]?.[col] as string)
    const last = parseFloat(sortedData[sortedData.length - 1]?.[col] as string)

    if (!isNaN(first) && !isNaN(last) && first !== 0) {
      const change = ((last - first) / first) * 100
      trends.push({
        column: col,
        change: parseFloat(change.toFixed(2)),
        direction: change > 0 ? 'up' : change < 0 ? 'down' : 'stable',
        period: `${sortedData[0][dateCol]} to ${sortedData[sortedData.length-1][dateCol]}`
      })
    }
  })

  return trends
}

function calculateAnomalies(data: Record<string, unknown>[], columns: string[]): Anomaly[] {
  const anomalies: Anomaly[] = []
  const numericCols = columns.filter(col => {
    const val = parseFloat(data[0]?.[col] as string)
    return !isNaN(val)
  })

  numericCols.forEach(col => {
    const values = data.map(row => parseFloat(row[col] as string)).filter(v => !isNaN(v))
    if (values.length < 3) return

    const mean = values.reduce((a, b) => a + b, 0) / values.length
    const stdDev = Math.sqrt(values.map(v => Math.pow(v - mean, 2)).reduce((a, b) => a + b, 0) / values.length)

    if (stdDev === 0) return

    data.forEach((row, index) => {
      const val = parseFloat(row[col] as string)
      if (!isNaN(val)) {
        const zScore = Math.abs((val - mean) / stdDev)
        if (zScore > 1.5) { // Lowered threshold for better detection in small sets
          anomalies.push({
            column: col,
            value: val,
            rowIndex: index,
            reason: `Z-Score of ${zScore.toFixed(2)} detected.`
          })
        }
      }
    })
  })

  return anomalies.slice(0, 5) // Limit to top 5
}

function calculateCorrelations(data: Record<string, unknown>[], columns: string[]): Correlation[] {
  const correlations: Correlation[] = []
  const numericCols = columns.filter(col => {
    const val = parseFloat(data[0]?.[col] as string)
    return !isNaN(val)
  })

  for (let i = 0; i < numericCols.length; i++) {
    for (let j = i + 1; j < numericCols.length; j++) {
      const col1 = numericCols[i]
      const col2 = numericCols[j]
      const vals1 = data.map(row => parseFloat(row[col1] as string))
      const vals2 = data.map(row => parseFloat(row[col2] as string))
      
      const n = vals1.length
      let sum1 = 0, sum2 = 0, sum1Sq = 0, sum2Sq = 0, pSum = 0
      let count = 0

      for (let k = 0; k < n; k++) {
        if (!isNaN(vals1[k]) && !isNaN(vals2[k])) {
          sum1 += vals1[k]
          sum2 += vals2[k]
          sum1Sq += Math.pow(vals1[k], 2)
          sum2Sq += Math.pow(vals2[k], 2)
          pSum += vals1[k] * vals2[k]
          count++
        }
      }

      if (count < 2) continue

      const num = pSum - (sum1 * sum2 / count)
      const den = Math.sqrt((sum1Sq - Math.pow(sum1, 2) / count) * (sum2Sq - Math.pow(sum2, 2) / count))
      
      if (den !== 0) {
        const r = num / den
        if (Math.abs(r) > 0.7) { // Only report strong correlations
          correlations.push({
            col1,
            col2,
            coefficient: parseFloat(r.toFixed(2))
          })
        }
      }
    }
  }

  return correlations
}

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
    trends: calculateTrends(data, columns),
    anomalies: calculateAnomalies(data, columns),
    correlations: calculateCorrelations(data, columns),
  }
}
