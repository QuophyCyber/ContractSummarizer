"use client"

import { useState } from "react"
import {
  AlertTriangle,
  Calendar,
  CheckSquare,
  ClipboardList,
  FileText,
  ChevronDown,
  ChevronUp,
  Star,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import type { ContractAnalysis, Risk, Deadline, Requirement, ChecklistItem } from "@/types/analysis"

interface AnalysisResultProps {
  analysis: ContractAnalysis
}

function SeverityBadge({ severity }: { severity: "high" | "medium" | "low" }) {
  return (
    <Badge
      variant={
        severity === "high" ? "destructive" : severity === "medium" ? "secondary" : "outline"
      }
      className="text-[10px]"
    >
      {severity}
    </Badge>
  )
}

function ScoreGauge({ score }: { score: number }) {
  const color =
    score >= 70
      ? "text-green-600 dark:text-green-400"
      : score >= 40
      ? "text-yellow-600 dark:text-yellow-400"
      : "text-destructive"

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={cn("text-4xl font-bold tabular-nums", color)}>{score}</div>
      <div className="text-xs text-muted-foreground">out of 100</div>
    </div>
  )
}

function RiskItem({ risk }: { risk: Risk }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="rounded-lg border border-border bg-muted/30 p-3">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-start justify-between gap-2 text-left"
      >
        <div className="flex items-center gap-2">
          <AlertTriangle
            className={cn(
              "size-4 shrink-0",
              risk.severity === "high"
                ? "text-destructive"
                : risk.severity === "medium"
                ? "text-yellow-500"
                : "text-muted-foreground"
            )}
          />
          <span className="text-sm font-medium text-foreground">{risk.title}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <SeverityBadge severity={risk.severity} />
          {expanded ? (
            <ChevronUp className="size-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="size-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
          <p className="text-xs text-muted-foreground">{risk.description}</p>
          {risk.mitigation && (
            <div className="rounded-md bg-primary/5 p-2">
              <p className="text-xs font-medium text-primary">Mitigation</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{risk.mitigation}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function DeadlineItem({ deadline }: { deadline: Deadline }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-3">
      <div
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-md",
          deadline.priority === "high"
            ? "bg-destructive/10"
            : deadline.priority === "medium"
            ? "bg-yellow-500/10"
            : "bg-muted"
        )}
      >
        <Calendar
          className={cn(
            "size-4",
            deadline.priority === "high"
              ? "text-destructive"
              : deadline.priority === "medium"
              ? "text-yellow-500"
              : "text-muted-foreground"
          )}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-foreground">{deadline.label}</p>
          <SeverityBadge severity={deadline.priority} />
        </div>
        <p className="mt-0.5 text-xs font-medium text-primary">{deadline.date}</p>
        <p className="mt-1 text-xs text-muted-foreground">{deadline.description}</p>
      </div>
    </div>
  )
}

function RequirementItem({ req }: { req: Requirement }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-3">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Badge variant={req.mandatory ? "default" : "outline"} className="text-[10px]">
            {req.category}
          </Badge>
          {req.mandatory && (
            <Badge variant="destructive" className="text-[10px]">
              Mandatory
            </Badge>
          )}
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">{req.description}</p>
      </div>
    </div>
  )
}

function ChecklistItemRow({ item }: { item: ChecklistItem }) {
  const [checked, setChecked] = useState(item.completed)

  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-muted/30 p-3 transition-colors hover:bg-muted/50">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={cn("text-sm text-foreground", checked && "line-through text-muted-foreground")}>
            {item.task}
          </p>
          <SeverityBadge severity={item.priority} />
        </div>
      </div>
    </label>
  )
}

export function AnalysisResult({ analysis }: AnalysisResultProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Score overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Card className="xl:col-span-1 flex flex-col items-center justify-center py-6">
          <CardContent className="flex flex-col items-center gap-1 p-0">
            <p className="text-xs font-medium text-muted-foreground">Opportunity Score</p>
            <ScoreGauge score={analysis.score} />
          </CardContent>
        </Card>

        <Card className="xl:col-span-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Score Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {Object.entries(analysis.score_breakdown).map(([key, value]) => (
              <div key={key} className="flex items-center gap-3">
                <p className="w-36 text-xs capitalize text-muted-foreground">
                  {key.replace(/_/g, " ")}
                </p>
                <Progress value={value} className="h-1.5 flex-1" />
                <p className="w-8 text-right text-xs font-medium text-foreground">{value}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Metadata */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: "Contract Type", value: analysis.contract_type },
          { label: "Contracting Authority", value: analysis.contracting_authority },
          { label: "Estimated Value", value: analysis.estimated_value ?? "Not specified" },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-border bg-muted/30 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {item.label}
            </p>
            <p className="mt-1 text-sm font-medium text-foreground">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Summary */}
      <Card>
        <CardHeader className="border-b pb-3">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold">
            <FileText className="size-4 text-primary" />
            Executive Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3">
          <p className="text-sm leading-relaxed text-muted-foreground">{analysis.summary}</p>
        </CardContent>
      </Card>

      {/* Tabbed sections */}
      <Tabs defaultValue="deadlines">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="deadlines" className="gap-1.5 text-xs">
            <Calendar className="size-3.5" />
            Deadlines ({analysis.deadlines.length})
          </TabsTrigger>
          <TabsTrigger value="risks" className="gap-1.5 text-xs">
            <AlertTriangle className="size-3.5" />
            Risks ({analysis.risks.length})
          </TabsTrigger>
          <TabsTrigger value="requirements" className="gap-1.5 text-xs">
            <ClipboardList className="size-3.5" />
            Requirements ({analysis.requirements.length})
          </TabsTrigger>
          <TabsTrigger value="checklist" className="gap-1.5 text-xs">
            <CheckSquare className="size-3.5" />
            Checklist ({analysis.checklist.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="deadlines" className="mt-4 flex flex-col gap-2">
          {analysis.deadlines.map((d, i) => (
            <DeadlineItem key={i} deadline={d} />
          ))}
        </TabsContent>

        <TabsContent value="risks" className="mt-4 flex flex-col gap-2">
          {analysis.risks.map((r, i) => (
            <RiskItem key={i} risk={r} />
          ))}
        </TabsContent>

        <TabsContent value="requirements" className="mt-4 flex flex-col gap-2">
          {analysis.requirements.map((r, i) => (
            <RequirementItem key={i} req={r} />
          ))}
        </TabsContent>

        <TabsContent value="checklist" className="mt-4 flex flex-col gap-2">
          {analysis.checklist.map((item, i) => (
            <ChecklistItemRow key={i} item={item} />
          ))}
        </TabsContent>
      </Tabs>

      {/* Key clauses */}
      {analysis.key_clauses && analysis.key_clauses.length > 0 && (
        <Card>
          <CardHeader className="border-b pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              <Star className="size-4 text-primary" />
              Key Clauses
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 pt-3">
            {analysis.key_clauses.map((clause, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                <p className="text-sm text-muted-foreground">{clause}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
