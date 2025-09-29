"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import { useAppStore } from "@/lib/store"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export default function SettingsPage() {
  const { enableCommunity, setEnableCommunity } = useAppStore()
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Settings</h1>
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <span className="text-sm text-muted-foreground">Toggle theme</span>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="community" checked={enableCommunity} onCheckedChange={setEnableCommunity} />
        <Label htmlFor="community">Enable Community</Label>
      </div>
    </div>
  )
}
