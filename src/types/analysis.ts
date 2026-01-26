export interface Deadline {
  label: string
  date: string
  description: string
  priority: "high" | "medium" | "low"
}

export interface Risk {
  title: string
  description: string
  severity: "high" | "medium" | "low"
  mitigation?: string
}

export interface Requirement {
  category: string
  description: string
  mandatory: boolean
}

export interface ChecklistItem {
  task: string
  completed: boolean
  priority: "high" | "medium" | "low"
}

export interface ContractAnalysis {
  summary: string
  contract_type: string
  contracting_authority: string
  estimated_value?: string
  deadlines: Deadline[]
  risks: Risk[]
  requirements: Requirement[]
  checklist: ChecklistItem[]
  score: number
  score_breakdown: {
    clarity: number
    compliance_risk: number
    opportunity: number
    completeness: number
  }
  key_clauses: string[]
  raw_text_preview?: string
}

export type AnalysisStatus = "pending" | "processing" | "complete" | "failed"
