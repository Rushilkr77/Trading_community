"use client"

import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function SearchInput({ onChange }: { onChange?: (q: string) => void }) {
  const [q, setQ] = useState("")
  const router = useRouter()

  return (
    <form
      className="flex-1"
      onSubmit={(e) => {
        e.preventDefault()
        if (q.trim()) {
          router.push(`/explore?q=${encodeURIComponent(q.trim())}`)
        }
      }}
    >
      <Input
        placeholder="Search symbols or names…"
        value={q}
        onChange={(e) => {
          setQ(e.target.value)
          onChange?.(e.target.value)
        }}
        aria-label="Search"
      />
    </form>
  )
}
