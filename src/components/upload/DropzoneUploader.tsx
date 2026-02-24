"use client"

import { useCallback, useState } from "react"
import { useDropzone, type FileRejection } from "react-dropzone"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Upload, FileText, X, Loader2, CheckCircle2, AlertCircle, Sparkles } from "lucide-react"
import { cn, formatBytes } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

const ACCEPTED_TYPES = {
  "application/pdf": [".pdf"],
}

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

type UploadStatus = "idle" | "uploading" | "analysing" | "complete" | "error"

interface UploadState {
  status: UploadStatus
  progress: number
  error?: string
  contractId?: string
}

export function DropzoneUploader() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [uploadState, setUploadState] = useState<UploadState>({
    status: "idle",
    progress: 0,
  })

  const onDrop = useCallback((accepted: File[], rejected: FileRejection[]) => {
    if (rejected.length > 0) {
      const error = rejected[0]?.errors[0]?.message ?? "Invalid file"
      toast.error(error)
      return
    }
    if (accepted[0]) {
      setFile(accepted[0])
      setUploadState({ status: "idle", progress: 0 })
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxSize: MAX_FILE_SIZE,
    maxFiles: 1,
    disabled: uploadState.status !== "idle",
  })

  function removeFile() {
    setFile(null)
    setUploadState({ status: "idle", progress: 0 })
  }

  async function handleUpload() {
    if (!file) return

    setUploadState({ status: "uploading", progress: 10 })

    try {
      const formData = new FormData()
      formData.append("file", file)

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (!uploadRes.ok) {
        const err = await uploadRes.json().catch(() => ({ error: "Upload failed" }))
        throw new Error((err as { error: string }).error ?? "Upload failed")
      }

      const { data: uploadData } = await uploadRes.json()
      setUploadState({ status: "analysing", progress: 50, contractId: uploadData.contract_id })

      const analyzeRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contract_id: uploadData.contract_id }),
      })

      if (!analyzeRes.ok) {
        const err = await analyzeRes.json().catch(() => ({ error: "Analysis failed" }))
        throw new Error((err as { error: string }).error ?? "Analysis failed")
      }

      setUploadState({ status: "complete", progress: 100, contractId: uploadData.contract_id })
      toast.success("Contract analysed successfully")

      setTimeout(() => {
        router.push(`/contracts/${uploadData.contract_id}`)
      }, 1200)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong"
      setUploadState({ status: "error", progress: 0, error: message })
      toast.error(message)
    }
  }

  const isProcessing =
    uploadState.status === "uploading" || uploadState.status === "analysing"

  return (
    <div className="flex flex-col gap-4">
      {/* Drop zone */}
      <div
        {...getRootProps()}
        className={cn(
          "relative flex min-h-52 cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 text-center transition-all",
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50",
          isProcessing || uploadState.status === "complete"
            ? "pointer-events-none cursor-default"
            : ""
        )}
      >
        <input {...getInputProps()} />

        {file ? (
          <div className="flex flex-col items-center gap-2">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
              <FileText className="size-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{file.name}</p>
              <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                "flex size-12 items-center justify-center rounded-full transition-colors",
                isDragActive ? "bg-primary/20" : "bg-muted"
              )}
            >
              <Upload
                className={cn(
                  "size-6 transition-colors",
                  isDragActive ? "text-primary" : "text-muted-foreground"
                )}
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {isDragActive ? "Drop your file here" : "Drag & drop your contract"}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                or click to browse · PDF only · max 10MB
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Progress */}
      {isProcessing && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">
              {uploadState.status === "uploading" ? "Uploading file..." : "Analysing with AI..."}
            </span>
            <span className="font-medium text-foreground">{uploadState.progress}%</span>
          </div>
          <Progress value={uploadState.progress} className="h-1.5" />
        </div>
      )}

      {/* Success */}
      {uploadState.status === "complete" && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300">
          <CheckCircle2 className="size-4 shrink-0" />
          Analysis complete. Redirecting to results...
        </div>
      )}

      {/* Error */}
      {uploadState.status === "error" && (
        <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle className="size-4 shrink-0" />
          {uploadState.error}
        </div>
      )}

      {/* Actions */}
      {file && uploadState.status === "idle" && (
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={removeFile} className="gap-1.5">
            <X className="size-3.5" />
            Remove
          </Button>
          <Button size="sm" onClick={handleUpload} className="flex-1 gap-1.5">
            <Sparkles className="size-3.5" />
            Analyse contract
          </Button>
        </div>
      )}

      {isProcessing && (
        <Button disabled size="sm" className="w-full gap-2">
          <Loader2 className="size-4 animate-spin" />
          {uploadState.status === "uploading" ? "Uploading..." : "Analysing..."}
        </Button>
      )}
    </div>
  )
}
