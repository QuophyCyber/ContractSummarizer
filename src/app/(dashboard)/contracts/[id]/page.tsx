import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, FileText, Loader2, AlertCircle } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { AnalysisResult } from "@/components/contracts/AnalysisResult"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { formatDate, formatBytes } from "@/lib/utils"
import type { Contract, Analysis } from "@/types/database"
import type { ContractAnalysis } from "@/types/analysis"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase.from("contracts").select("title").eq("id", id).single()
  const row = data as Pick<Contract, "title"> | null
  return { title: row?.title ?? "Contract" }
}

const statusConfig = {
  pending: {
    label: "Pending",
    variant: "secondary" as const,
    spinning: false,
    message: "This contract is queued for analysis.",
  },
  processing: {
    label: "Analysing",
    variant: "outline" as const,
    spinning: true,
    message: "AI is currently analysing this document. This usually takes under 60 seconds.",
  },
  complete: { label: "Complete", variant: "default" as const, spinning: false, message: null },
  failed: {
    label: "Failed",
    variant: "destructive" as const,
    spinning: false,
    message: "Analysis failed. Please try uploading again.",
  },
}

export default async function ContractDetailPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const [contractRes, analysisRes] = await Promise.all([
    supabase.from("contracts").select("*").eq("id", id).eq("user_id", user!.id).single(),
    supabase
      .from("analyses")
      .select("*")
      .eq("contract_id", id)
      .eq("user_id", user!.id)
      .single(),
  ])

  if (!contractRes.data) notFound()

  const contract = contractRes.data as Contract
  const analysis = analysisRes.data as Analysis | null
  const statusKey = contract.status as keyof typeof statusConfig
  const status = statusConfig[statusKey] ?? statusConfig.pending

  return (
    <div className="mx-auto max-w-4xl p-6">
      {/* Back */}
      <Button
        variant="ghost"
        size="sm"
        render={<Link href="/contracts" />}
        className="mb-4 -ml-2 gap-1.5 text-muted-foreground"
      >
        <ArrowLeft className="size-4" />
        All contracts
      </Button>

      {/* Header */}
      <div className="mb-6 flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <FileText className="size-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl font-bold text-foreground">{contract.title}</h1>
            <Badge variant={status.variant}>{status.label}</Badge>
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {contract.file_name} · {formatBytes(contract.file_size)} · Uploaded{" "}
            {formatDate(contract.created_at)}
          </p>
        </div>
      </div>

      {/* Non-complete states */}
      {contract.status !== "complete" && (
        <Card>
          <CardContent className="flex items-center gap-3 py-6">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
              {contract.status === "failed" ? (
                <AlertCircle className="size-5 text-destructive" />
              ) : (
                <Loader2
                  className={`size-5 text-muted-foreground ${status.spinning ? "animate-spin" : ""}`}
                />
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{status.label}</p>
              {status.message && (
                <p className="mt-0.5 text-sm text-muted-foreground">{status.message}</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analysis results */}
      {contract.status === "complete" && analysis?.result && (
        <AnalysisResult analysis={analysis.result as unknown as ContractAnalysis} />
      )}
    </div>
  )
}
