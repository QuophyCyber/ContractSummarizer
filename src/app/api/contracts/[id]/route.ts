import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import type { ContractWithAnalysis } from "@/types/database"
import type { ApiResponse } from "@/types/api"

interface Context {
  params: Promise<{ id: string }>
}

export async function GET(
  _request: NextRequest,
  { params }: Context
): Promise<NextResponse<ApiResponse<ContractWithAnalysis>>> {
  try {
    const { id } = await params
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { data: contract, error } = await supabase
      .from("contracts")
      .select("*, analysis:analyses(*)")
      .eq("id", id)
      .eq("user_id", user.id)
      .single()

    if (error || !contract) {
      return NextResponse.json({ success: false, error: "Contract not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: contract as unknown as ContractWithAnalysis })
  } catch (error) {
    console.error("Contract detail error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: Context
): Promise<NextResponse> {
  try {
    const { id } = await params
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { data: contractData } = await supabase
      .from("contracts")
      .select("file_path")
      .eq("id", id)
      .eq("user_id", user.id)
      .single()

    if (!contractData) {
      return NextResponse.json({ success: false, error: "Contract not found" }, { status: 404 })
    }

    const contract = contractData as { file_path: string }

    await supabase.storage.from("contracts").remove([contract.file_path])
    await supabase.from("contracts").delete().eq("id", id).eq("user_id", user.id)

    return NextResponse.json({ success: true, data: null })
  } catch (error) {
    console.error("Contract delete error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
