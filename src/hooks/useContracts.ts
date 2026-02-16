"use client"

import { useEffect, useState, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import type { Contract } from "@/types/database"

export function useContracts() {
  const [contracts, setContracts] = useState<Contract[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  const fetchContracts = useCallback(async () => {
    setLoading(true)
    setError(null)

    const { data, error: fetchError } = await supabase
      .from("contracts")
      .select("*")
      .order("created_at", { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setContracts((data ?? []) as Contract[])
    }

    setLoading(false)
  }, [supabase])

  useEffect(() => {
    fetchContracts()
  }, [fetchContracts])

  async function deleteContract(id: string) {
    const res = await fetch(`/api/contracts/${id}`, { method: "DELETE" })
    if (res.ok) {
      setContracts((prev) => prev.filter((c) => c.id !== id))
    }
    return res.ok
  }

  return { contracts, loading, error, refetch: fetchContracts, deleteContract }
}
