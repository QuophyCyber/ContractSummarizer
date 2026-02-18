import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import type { ApiResponse, PaginatedResponse } from "@/types/api"
import type { Contract } from "@/types/database"

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = request.nextUrl
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10))
    const perPage = Math.min(50, parseInt(searchParams.get("per_page") ?? "20", 10))
    const status = searchParams.get("status")

    let query = supabase
      .from("contracts")
      .select("*", { count: "exact" })
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .range((page - 1) * perPage, page * perPage - 1)

    if (status) {
      query = query.eq("status", status)
    }

    const { data, error, count } = await query

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    const response: ApiResponse<PaginatedResponse<Contract>> = {
      success: true,
      data: {
        data: (data ?? []) as Contract[],
        total: count ?? 0,
        page,
        per_page: perPage,
        has_more: (count ?? 0) > page * perPage,
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("Contracts list error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
