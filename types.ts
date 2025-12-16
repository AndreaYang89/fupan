export interface TradeInput {
  ticker: string;
  action: string;
  price: string;
  quantity: string;
  rationale: string;
  result: string;
  reflection: string;
}

export enum MatrixType {
  A = 'A', // Good Trade, Good Result
  B = 'B', // Good Trade, Bad Result
  C = 'C', // Bad Trade, Good Result
  D = 'D', // Bad Trade, Bad Result
}

export interface AnalysisResponse {
  categorization: {
    type: string;
    matrixCode: MatrixType;
    matrixDescription: string;
  };
  diagnosis: {
    attribution: string;
    counterfactual: string;
  };
  scoring: {
    logic: number;
    execution: number;
    risk: number;
    total: number;
    summary: string;
  };
  psychology: string;
  actionPlan: string[];
}

export interface TradeHistoryItem {
  id: string;
  timestamp: number;
  input: TradeInput;
  analysis: AnalysisResponse;
}