import { z } from "zod";

export const numericStatsSchema = z.object({
  min: z.number(),
  max: z.number(),
  mean: z.number(),
});

export const trendSchema = z.object({
  column: z.string(),
  change: z.number(),
  direction: z.enum(['up', 'down', 'stable']),
  period: z.string(),
});

export const anomalySchema = z.object({
  column: z.string(),
  value: z.number(),
  rowIndex: z.number(),
  reason: z.string(),
});

export const correlationSchema = z.object({
  col1: z.string(),
  col2: z.string(),
  coefficient: z.number(),
});

export const datasetSummarySchema = z.object({
  rowCount: z.number().nonnegative(),
  columns: z.array(z.string()),
  numericStats: z.record(z.string(), numericStatsSchema),
  categoryStats: z.record(z.string(), z.array(z.tuple([z.string(), z.number()]))),
  sampleRows: z.array(z.record(z.string(), z.unknown())),
  trends: z.array(trendSchema).optional(),
  anomalies: z.array(anomalySchema).optional(),
  correlations: z.array(correlationSchema).optional(),
});

export const generateInsightsRequestSchema = z.object({
  fileName: z.string().min(1, "File name is required"),
  datasetSummary: datasetSummarySchema,
});

export type GenerateInsightsRequest = z.infer<typeof generateInsightsRequestSchema>;
export type DatasetSummary = z.infer<typeof datasetSummarySchema>;
export type NumericStats = z.infer<typeof numericStatsSchema>;
