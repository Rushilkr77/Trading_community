"use client"

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { findGlossary } from "@/lib/glossary"

export function GlossaryChip({ slug }: { slug: string }) {
  const term = findGlossary(slug)
  if (!term) return null
  return (
    <TooltipProvider>
      <Sheet>
        <Tooltip>
          <TooltipTrigger asChild>
            <SheetTrigger asChild>
              <Badge variant="secondary" className="cursor-pointer">
                {term.label}
              </Badge>
            </SheetTrigger>
          </TooltipTrigger>
          <TooltipContent>{term.shortDef}</TooltipContent>
        </Tooltip>
        <SheetContent side="right" className="w-[360px]">
          <SheetHeader>
            <SheetTitle>{term.label}</SheetTitle>
          </SheetHeader>
          <div className="mt-4 space-y-3 text-sm">
            <p>{term.longDef}</p>
            {term.example && (
              <p>
                <span className="font-medium">Example:</span> {term.example}
              </p>
            )}
            {term.related?.length ? (
              <p>
                <span className="font-medium">Related:</span> {term.related.join(", ")}
              </p>
            ) : null}
          </div>
        </SheetContent>
      </Sheet>
    </TooltipProvider>
  )
}
