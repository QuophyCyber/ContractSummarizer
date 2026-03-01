import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { createClient } from "@/lib/supabase/server"
import { parsePdf } from "@/lib/pdf/parser"
import { analyzeContract } from "@/lib/ai/analyze"
import type { ApiResponse, AnalyzeResponse } from "@/types/api"

const BodySchema = z.object({
  contract_id: z.string().uuid("Invalid contract ID"),
})

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<AnalyzeResponse>>> {
  const startTime = Date.now()

  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json().catch(() => null)
    const parsed = BodySchema.safeParse(body)

    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Invalid request"
      return NextResponse.json({ success: false, error: message }, { status: 400 })
    }

    const { contract_id } = parsed.data

    const { data: contractData, error: contractError } = await supabase
      .from("contracts")
      .select("*")
      .eq("id", contract_id)
      .eq("user_id", user.id)
      .single()

    if (contractError || !contractData) {
      return NextResponse.json({ success: false, error: "Contract not found" }, { status: 404 })
    }

    const contract = contractData as {
      id: string
      status: string
      file_path: string
    }

    if (contract.status === "processing") {
      return NextResponse.json(
        { success: false, error: "Analysis already in progress" },
        { status: 409 }
      )
    }

    if (contract.status === "complete") {
      const { data: existing } = await supabase
        .from("analyses")
        .select("id")
        .eq("contract_id", contract_id)
        .single()

      const existingRow = existing as { id: string } | null
      return NextResponse.json({
        success: true,
        data: { analysis_id: existingRow?.id ?? contract_id, status: "complete" },
      })
    }

    // Mark as processing
    await supabase
      .from("contracts")
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .update({ status: "processing" } as any)
      .eq("id", contract_id)

    // Download file
    const { data: fileData, error: downloadError } = await supabase.storage
      .from("contracts")
      .download(contract.file_path)

    if (downloadError || !fileData) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await supabase.from("contracts").update({ status: "failed" } as any).eq("id", contract_id)
      return NextResponse.json(
        { success: false, error: "Failed to retrieve file from storage" },
        { status: 500 }
      )
    }

    const arrayBuffer = await fileData.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Parse PDF
    let parsedDoc
    try {
      parsedDoc = await parsePdf(buffer)
    } catch (parseError) {
      console.error("PDF parse error:", parseError)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await supabase.from("contracts").update({ status: "failed" } as any).eq("id", contract_id)
      return NextResponse.json(
        { success: false, error: "Failed to extract text from PDF" },
        { status: 422 }
      )
    }

    if (!parsedDoc.text || parsedDoc.text.length < 100) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await supabase.from("contracts").update({ status: "failed" } as any).eq("id", contract_id)
      return NextResponse.json(
        {
          success: false,
          error:
            "PDF appears to be empty or image-only. Text extraction requires selectable text.",
        },
        { status: 422 }
      )
    }

    // Run AI
    let analysisResult
    try {
      analysisResult = await analyzeContract(parsedDoc.text)
    } catch (aiError) {
      console.error("AI analysis error:", aiError)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await supabase.from("contracts").update({ status: "failed" } as any).eq("id", contract_id)
      return NextResponse.json(
        { success: false, error: "AI analysis failed. Please try again." },
        { status: 500 }
      )
    }

    const processingTime = Date.now() - startTime

    // Save analysis
    const { data: savedAnalysis } = await supabase
      .from("analyses")
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .insert({
        contract_id,
        user_id: user.id,
        result: analysisResult as unknown,
        processing_time_ms: processingTime,
      } as any)
      .select("id")
      .single()

    // Mark complete
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await supabase.from("contracts").update({ status: "complete" } as any).eq("id", contract_id)

    const saved = savedAnalysis as { id: string } | null

    return NextResponse.json({
      success: true,
      data: { analysis_id: saved?.id ?? contract_id, status: "complete" },
    })
  } catch (error) {
    console.error("Analyze route error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
