export interface NumericStats {
  mean: number;
  min: number;
  max: number;
}

export interface CategoryStats {
  [column: string]: [string, number][];
}

export interface DatasetSummary {
  rowCount: number;
  columns: string[];
  numericStats: { [column: string]: NumericStats };
  categoryStats: CategoryStats;
  sampleRows: Record<string, unknown>[];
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
