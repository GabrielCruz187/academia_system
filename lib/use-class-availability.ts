"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { BALLET_CLASSES, type ClassSchedule } from "@/lib/classes-data"

export type ClassCounts = Record<string, number>

/**
 * Conta as matrículas das turmas que têm limite de vagas.
 * Se a consulta falhar, a turma é tratada como com vaga (não bloqueia a matrícula por erro de rede).
 */
async function fetchCounts(): Promise<ClassCounts> {
  const supabase = createClient()
  const limited = BALLET_CLASSES.filter((c) => c.capacity !== undefined)

  const results = await Promise.all(
    limited.map(async (c) => {
      const { count, error } = await supabase
        .from("enrollments")
        .select("id", { count: "exact", head: true })
        .eq("selected_class", c.displayName)
      return [c.displayName, error ? 0 : (count ?? 0)] as const
    }),
  )

  return Object.fromEntries(results)
}

export function useClassAvailability() {
  const [counts, setCounts] = useState<ClassCounts>({})
  const [loaded, setLoaded] = useState(false)
  const countsRef = useRef<ClassCounts>({})

  const refresh = useCallback(async () => {
    const next = await fetchCounts()
    countsRef.current = next
    setCounts(next)
    setLoaded(true)
    return next
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const spotsLeft = useCallback(
    (c: ClassSchedule, source: ClassCounts = counts) =>
      c.capacity === undefined ? Number.POSITIVE_INFINITY : Math.max(0, c.capacity - (source[c.displayName] ?? 0)),
    [counts],
  )

  const isFull = useCallback((c: ClassSchedule, source: ClassCounts = counts) => spotsLeft(c, source) === 0, [spotsLeft, counts])

  return { counts, loaded, refresh, spotsLeft, isFull }
}
