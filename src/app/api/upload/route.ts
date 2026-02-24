import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import type { ApiResponse, UploadResponse } from "@/types/api"

const ALLOWED_TYPES = ["application/pdf"]
const MAX_SIZE = 10 * 1024 * 1024 // 10MB

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<UploadResponse>>> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 })
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: "Only PDF files are accepted" },
        { status: 400 }
      )
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, error: "File exceeds the 10MB limit" },
        { status: 400 }
      )
    }

    // Check quota
    const { data: profileData } = await supabase
      .from("profiles")
      .select("uploads_used, uploads_limit")
      .eq("id", user.id)
      .single()

    const profile = profileData as { uploads_used: number; uploads_limit: number } | null

    if (profile && profile.uploads_used >= profile.uploads_limit) {
      return NextResponse.json(
        { success: false, error: "Upload limit reached. Upgrade your plan to continue." },
        { status: 403 }
      )
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_")
    const timestamp = Date.now()
    const filePath = `${user.id}/${timestamp}_${sanitizedName}`

    const { error: storageError } = await supabase.storage
      .from("contracts")
      .upload(filePath, buffer, { contentType: file.type, cacheControl: "3600", upsert: false })

    if (storageError) {
      console.error("Storage upload error:", storageError)
      return NextResponse.json(
        { success: false, error: "File storage failed. Please try again." },
        { status: 500 }
      )
    }

    const title = sanitizedName.replace(/\.pdf$/i, "").replace(/_/g, " ")

    const { data: contractData, error: dbError } = await supabase
      .from("contracts")
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .insert({
        user_id: user.id,
        title,
        file_name: file.name,
        file_path: filePath,
        file_size: file.size,
        file_type: file.type,
        status: "pending",
      } as any)
      .select("id")
      .single()

    if (dbError || !contractData) {
      await supabase.storage.from("contracts").remove([filePath])
      return NextResponse.json(
        { success: false, error: "Failed to save contract record." },
        { status: 500 }
      )
    }

    const contract = contractData as { id: string }

    // Increment upload counter
    await supabase
      .from("profiles")
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .update({ uploads_used: (profile?.uploads_used ?? 0) + 1 } as any)
      .eq("id", user.id)

    return NextResponse.json({
      success: true,
      data: {
        contract_id: contract.id,
        file_path: filePath,
        file_name: file.name,
        file_size: file.size,
      },
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
