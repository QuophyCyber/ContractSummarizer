export interface ApiSuccess<T> {
  success: true
  data: T
  message?: string
}

export interface ApiError {
  success: false
  error: string
  code?: string
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError

export interface UploadResponse {
  contract_id: string
  file_path: string
  file_name: string
  file_size: number
}

export interface AnalyzeResponse {
  analysis_id: string
  status: "processing" | "complete"
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  per_page: number
  has_more: boolean
}
