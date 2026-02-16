import { Metadata } from "next"
import Link from "next/link"
import { FileText, Upload, CheckCircle2, Clock, ArrowRight, Sparkles } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { StatsCard } from "@/components/dashboard/StatsCard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatRelativeTime, formatBytes } from "@/lib/utils"
import type { Contract, Profile } from "@/types/database"

export const metadata: Metadata = {
  title: "Dashboard",
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const [contractsRes, profileRes] = await Promise.all([
    supabase
      .from("contracts")
      .select("id, status, created_at, title, file_name, file_size")
      .eq("user_id", user!.id)
      .order("created_at", { ascending: false }),
    supabase.from("profiles").select("*").eq("id", user!.id).single(),
  ])

  const contracts = (contractsRes.data ?? []) as Contract[]
  const profile = profileRes.data as Profile | null

  const stats = {
    total: contracts.length,
    complete: contracts.filter((c) => c.status === "complete").length,
    pending: contracts.filter((c) => c.status === "pending" || c.status === "processing").length,
    uploadsUsed: profile?.uploads_used ?? 0,
    uploadsLimit: profile?.uploads_limit ?? 10,
  }

  const recentContracts = contracts.slice(0, 5)

  return (
    <div className="flex flex-col gap-8 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">
            Welcome back
            {profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Here&apos;s what&apos;s happening with your contracts today.
          </p>
        </div>
        <Button render={<Link href="/upload" />} size="sm">
          <Upload className="size-4" />
          Upload contract
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Contracts"
          value={stats.total}
          icon={FileText}
          description="All uploaded documents"
        />
        <StatsCard
          title="Analysed"
          value={stats.complete}
          icon={CheckCircle2}
          description="Successfully processed"
          change={
            stats.total > 0 ? `${Math.round((stats.complete / stats.total) * 100)}%` : undefined
          }
          changeType="positive"
        />
        <StatsCard
          title="Pending"
          value={stats.pending}
          icon={Clock}
          description="Awaiting analysis"
        />
        <StatsCard
          title="Uploads Used"
          value={`${stats.uploadsUsed} / ${stats.uploadsLimit}`}
          icon={Sparkles}
          description={`Free plan · ${stats.uploadsLimit - stats.uploadsUsed} remaining`}
        />
      </div>

      {/* Recent contracts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between border-b pb-3">
              <CardTitle className="text-sm font-semibold">Recent Contracts</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                render={<Link href="/contracts" />}
                className="h-7 text-xs"
              >
                View all
                <ArrowRight className="size-3.5" />
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              {recentContracts.length === 0 ? (
                <EmptyContracts />
              ) : (
                <div className="divide-y divide-border">
                  {recentContracts.map((contract) => (
                    <ContractRow key={contract.id} contract={contract} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick actions */}
        <div>
          <Card>
            <CardHeader className="border-b pb-3">
              <CardTitle className="text-sm font-semibold">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 pt-3">
              <Button
                variant="outline"
                className="w-full justify-start gap-2"
                render={<Link href="/upload" />}
              >
                <Upload className="size-4 text-muted-foreground" />
                Upload new contract
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start gap-2"
                render={<Link href="/contracts" />}
              >
                <FileText className="size-4 text-muted-foreground" />
                View all contracts
              </Button>
            </CardContent>
          </Card>

          {/* Plan card */}
          <Card className="mt-4 border-primary/20 bg-primary/5">
            <CardContent className="pt-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Sparkles className="size-4 text-primary" />
                Free Plan
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                {stats.uploadsLimit - stats.uploadsUsed} uploads remaining. Upgrade to Pro for
                unlimited analysis.
              </p>
              <Button size="sm" className="mt-3 w-full text-xs">
                Upgrade to Pro
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function ContractRow({ contract }: { contract: Contract }) {
  const statusConfig = {
    pending: { label: "Pending", variant: "secondary" as const },
    processing: { label: "Analysing...", variant: "outline" as const },
    complete: { label: "Complete", variant: "default" as const },
    failed: { label: "Failed", variant: "destructive" as const },
  }

  const status = statusConfig[contract.status] ?? statusConfig.pending

  return (
    <Link
      href={`/contracts/${contract.id}`}
      className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/50"
    >
      <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10">
        <FileText className="size-4 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="truncate text-sm font-medium text-foreground">{contract.title}</p>
        <p className="text-xs text-muted-foreground">
          {formatRelativeTime(contract.created_at)} · {formatBytes(contract.file_size)}
        </p>
      </div>
      <Badge variant={status.variant} className="shrink-0">
        {status.label}
      </Badge>
    </Link>
  )
}

function EmptyContracts() {
  return (
    <div className="flex flex-col items-center gap-3 py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-muted">
        <FileText className="size-5 text-muted-foreground" />
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">No contracts yet</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Upload your first contract to get started
        </p>
      </div>
      <Button size="sm" render={<Link href="/upload" />}>
        <Upload className="size-4" />
        Upload contract
      </Button>
    </div>
  )
}
