import { describe, it, expect } from "vitest"
import { generateDatasetSummary } from "./csvUtils"

describe("csvUtils - Statistical Analysis", () => {
  const mockData = [
    { date: "2023-01-01", sales: "100", category: "A" },
    { date: "2023-02-01", sales: "110", category: "B" },
    { date: "2023-03-01", sales: "120", category: "A" },
    { date: "2023-04-01", sales: "300", category: "C" }, // Anomaly
    { date: "2023-05-01", sales: "140", category: "B" },
  ]

  it("should detect trends in numeric data", () => {
    const summary = generateDatasetSummary(mockData)
    expect(summary?.trends).toBeDefined()
    const salesTrend = summary?.trends?.find(t => t.column === "sales")
    expect(salesTrend).toBeDefined()
    expect(salesTrend?.direction).toBe("up")
    expect(salesTrend?.change).toBeGreaterThan(0)
  })

  it("should detect anomalies in numeric data", () => {
    const summary = generateDatasetSummary(mockData)
    expect(summary?.anomalies).toBeDefined()
    const salesAnomaly = summary?.anomalies?.find(a => a.column === "sales")
    expect(salesAnomaly).toBeDefined()
    expect(salesAnomaly?.value).toBe(300)
  })

  it("should detect correlations between numeric columns", () => {
    const correlatedData = [
      { x: "1", y: "2" },
      { x: "2", y: "4" },
      { x: "3", y: "6" },
      { x: "4", y: "8" },
      { x: "5", y: "10" },
    ]
    const summary = generateDatasetSummary(correlatedData)
    expect(summary?.correlations).toBeDefined()
    const corr = summary?.correlations?.[0]
    expect(corr?.coefficient).toBe(1)
  })

  it("should handle empty or invalid data gracefully", () => {
    expect(generateDatasetSummary([])).toBeNull()
  })
})
