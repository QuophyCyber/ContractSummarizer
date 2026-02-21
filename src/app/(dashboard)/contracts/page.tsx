import { Metadata } from "next"
import Link from "next/link"
import { FileText, Upload, Search } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { formatRelativeTime, formatBytes } from "@/lib/utils"
import type { Contract } from "@/types/database"

export const metadata: Metadata = {
  title: "Contracts",
}

const statusConfig = {
  pending: { label: "Pending", variant: "secondary" as const },
  processing: { label: "Analysing", variant: "outline" as const },
  complete: { label: "Complete", variant: "default" as const },
  failed: { label: "Failed", variant: "destructive" as const },
}

export default async function ContractsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data } = await supabase
    .from("contracts")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })

  const items = (data ?? []) as Contract[]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Contracts</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {items.length} {items.length === 1 ? "document" : "documents"} uploaded
          </p>
        </div>
        <Button render={<Link href="/upload" />} size="sm">
          <Upload className="size-4" />
          Upload new
        </Button>
      </div>

      {items.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="flex flex-col gap-2">
          {items.map((contract) => (
            <ContractItem key={contract.id} contract={contract} />
          ))}
        </div>
      )}
    </div>
  )
}

function ContractItem({ contract }: { contract: Contract }) {
  const status = statusConfig[contract.status] ?? statusConfig.pending

  return (
    <Link href={`/contracts/${contract.id}`}>
      <Card className="transition-all hover:shadow-sm hover:ring-primary/20">
        <CardContent className="flex items-center gap-4 py-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <FileText className="size-4 text-primary" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-semibold text-foreground">{contract.title}</p>
              <Badge variant={status.variant} className="shrink-0">
                {status.label}
              </Badge>
            </div>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {contract.file_name} · {formatBytes(contract.file_size)} ·{" "}
              {formatRelativeTime(contract.created_at)}
            </p>
          </div>

          <div className="shrink-0 text-right">
            <p className="text-xs text-muted-foreground">
              {contract.file_type === "application/pdf" ? "PDF" : contract.file_type}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-border py-20 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Search className="size-6 text-muted-foreground" />
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">No contracts yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload your first contract or tender document to get started.
        </p>
      </div>
      <Button render={<Link href="/upload" />} size="sm">
        <Upload className="size-4" />
        Upload contract
      </Button>
    </div>
  )
}
