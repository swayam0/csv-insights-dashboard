export interface NumericStats {
  mean: number;
  min: number;
  max: number;
}

export interface CategoryStats {
  [column: string]: [string, number][];
}

export interface Trend {
  column: string;
  change: number;
  direction: 'up' | 'down' | 'stable';
  period: string;
}

export interface Anomaly {
  column: string;
  value: number;
  rowIndex: number;
  reason: string;
}

export interface Correlation {
  col1: string;
  col2: string;
  coefficient: number;
}

export interface DatasetSummary {
  rowCount: number;
  columns: string[];
  numericStats: { [column: string]: NumericStats };
  categoryStats: CategoryStats;
  sampleRows: Record<string, unknown>[];
  trends?: Trend[];
  anomalies?: Anomaly[];
  correlations?: Correlation[];
}

export interface Report {
  id: string;
  file_name: string;
  summary: string;
  created_at: string;
}

export interface SystemStatus {
  backend: string;
  database: string;
  llm: string;
}
