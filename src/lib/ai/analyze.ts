import OpenAI from "openai"
import { z } from "zod"
import type { ContractAnalysis } from "@/types/analysis"
import { ANALYSIS_SYSTEM_PROMPT, ANALYSIS_USER_PROMPT } from "./prompts"

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const MAX_TOKENS_INPUT = 100_000
const CHARS_PER_TOKEN = 4

function truncateToTokenLimit(text: string, maxTokens: number): string {
  const maxChars = maxTokens * CHARS_PER_TOKEN
  if (text.length <= maxChars) return text
  return text.slice(0, maxChars) + "\n\n[Document truncated for analysis...]"
}

const DeadlineSchema = z.object({
  label: z.string(),
  date: z.string(),
  description: z.string(),
  priority: z.enum(["high", "medium", "low"]),
})

const RiskSchema = z.object({
  title: z.string(),
  description: z.string(),
  severity: z.enum(["high", "medium", "low"]),
  mitigation: z.string().optional(),
})

const RequirementSchema = z.object({
  category: z.string(),
  description: z.string(),
  mandatory: z.boolean(),
})

const ChecklistItemSchema = z.object({
  task: z.string(),
  completed: z.boolean(),
  priority: z.enum(["high", "medium", "low"]),
})

const AnalysisSchema = z.object({
  summary: z.string(),
  contract_type: z.string(),
  contracting_authority: z.string(),
  estimated_value: z.string().optional(),
  deadlines: z.array(DeadlineSchema),
  risks: z.array(RiskSchema),
  requirements: z.array(RequirementSchema),
  checklist: z.array(ChecklistItemSchema),
  score: z.number().min(0).max(100),
  score_breakdown: z.object({
    clarity: z.number().min(0).max(100),
    compliance_risk: z.number().min(0).max(100),
    opportunity: z.number().min(0).max(100),
    completeness: z.number().min(0).max(100),
  }),
  key_clauses: z.array(z.string()),
})

export async function analyzeContract(rawText: string): Promise<ContractAnalysis> {
  const truncated = truncateToTokenLimit(rawText, MAX_TOKENS_INPUT)

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: ANALYSIS_SYSTEM_PROMPT },
      { role: "user", content: ANALYSIS_USER_PROMPT(truncated) },
    ],
    temperature: 0.1,
    response_format: { type: "json_object" },
    max_tokens: 4096,
  })

  const content = response.choices[0]?.message?.content
  if (!content) {
    throw new Error("OpenAI returned an empty response")
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(content)
  } catch {
    throw new Error("OpenAI returned invalid JSON")
  }

  const validated = AnalysisSchema.safeParse(parsed)
  if (!validated.success) {
    console.error("Analysis schema validation failed:", validated.error.flatten())
    // Return partial result with fallback values rather than failing
    return parsed as ContractAnalysis
  }

  return validated.data as ContractAnalysis
}
