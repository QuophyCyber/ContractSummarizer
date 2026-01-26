import type { AnalysisStatus } from "./analysis"

export interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  plan: "free" | "pro" | "enterprise"
  uploads_used: number
  uploads_limit: number
  created_at: string
  updated_at: string
}

export interface Contract {
  id: string
  user_id: string
  title: string
  file_name: string
  file_path: string
  file_size: number
  file_type: string
  status: AnalysisStatus
  created_at: string
  updated_at: string
}

export interface Analysis {
  id: string
  contract_id: string
  user_id: string
  result: Record<string, unknown> | null
  error_message: string | null
  processing_time_ms: number | null
  created_at: string
  updated_at: string
}

export interface ContractWithAnalysis extends Contract {
  analysis?: Analysis | null
}

// Supabase-compatible Database type
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: Omit<Profile, "created_at" | "updated_at">
        Update: Partial<Omit<Profile, "id" | "created_at">>
        Relationships: []
      }
      contracts: {
        Row: Contract
        Insert: Omit<Contract, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<Contract, "id" | "user_id" | "created_at">>
        Relationships: []
      }
      analyses: {
        Row: Analysis
        Insert: Omit<Analysis, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<Analysis, "id" | "contract_id" | "user_id" | "created_at">>
        Relationships: []
      }
    }
    Views: { [_ in never]: never }
    Functions: { [_ in never]: never }
    Enums: { [_ in never]: never }
    CompositeTypes: { [_ in never]: never }
  }
}
