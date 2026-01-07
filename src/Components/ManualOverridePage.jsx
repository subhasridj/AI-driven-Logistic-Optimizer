import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card"
import { Input } from "@/Components/ui/input"
import { Button } from "@/Components/ui/button"
import { Switch } from "@/Components/ui/switch"
import { useState } from "react"

const exampleOverrides = [
  {
    id: "OR-12",
    title: "Force departure of VSL-224",
    by: "ops.manager@company.com",
    time: "2025-10-14 11:36",
    affected: ["VSL-224", "Port SZX"],
    reason: "Critical delivery required for emergency supplies.",
    active: true
  },
  {
    id: "OR-18",
    title: "Unlock warehouse gate",
    by: "planner@company.com",
    time: "2025-10-11 09:20",
    affected: ["WH-45"],
    reason: "Manual inspection authorized.",
    active: false
  }
]

export default function ManualOverridePage() {
  const [overrides, setOverrides] = useState(exampleOverrides)
  const [newOverride, setNewOverride] = useState({
    title: "",
    reason: "",
    affected: "",
    active: true
  })

  const handleInput = (field, value) => {
    setNewOverride({ ...newOverride, [field]: value })
  }

  const handleAdd = () => {
    if (!newOverride.title || !newOverride.reason) return
    setOverrides([
      {
        id: `OR-${Math.floor(100 + Math.random() * 900)}`,
        title: newOverride.title,
        by: "ops.manager@company.com",
        time: new Date().toLocaleString(),
        affected: newOverride.affected.split(",").map(x => x.trim()).filter(Boolean),
        reason: newOverride.reason,
        active: newOverride.active,
      },
      ...overrides
    ])
    setNewOverride({
      title: "",
      reason: "",
      affected: "",
      active: true
    })
  }

  return (
    <>
      <section className="mb-6">
        <h1 className="text-2xl font-semibold">Manual Overrides</h1>
        <p className="text-gray-600 text-sm">
          Create, view, and manage emergency operational actions that override automation.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Create Override</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input
              placeholder="Override action (e.g., Hold Vehicle VSL-224)"
              value={newOverride.title}
              onChange={e => handleInput("title", e.target.value)}
            />
            <Input
              placeholder="Affected assets (comma separated, e.g., VSL-224, Port SZX)"
              value={newOverride.affected}
              onChange={e => handleInput("affected", e.target.value)}
            />
            <Input
              placeholder="Reason"
              value={newOverride.reason}
              onChange={e => handleInput("reason", e.target.value)}
            />
            <div className="flex items-center gap-2">
              <Switch
                id="overrideActive"
                checked={newOverride.active}
                onCheckedChange={active => handleInput("active", active)}
              />
              <label htmlFor="overrideActive" className="text-sm">
                Active Immediately
              </label>
            </div>
            <Button className="w-full" onClick={handleAdd}>
              Apply Override
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Active & Past Overrides</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {overrides.length === 0 ? (
              <div className="text-gray-500 text-sm">No manual overrides recorded.</div>
            ) : (
              overrides.map(o => (
                <div key={o.id} className="rounded-md border p-3 mb-2 bg-gray-50">
                  <div className="flex justify-between items-center">
                    <div className="font-medium">{o.title}</div>
                    <span className={`px-2 py-1 rounded text-xs ${o.active ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-500"}`}>
                      {o.active ? "Active" : "Resolved"}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 mb-1">{o.time} · {o.by}</div>
                  {o.affected.length > 0 && (
                    <div className="text-xs mb-1">
                      <span className="font-medium">Affected: </span>
                      {o.affected.join(", ")}
                    </div>
                  )}
                  <div className="text-xs text-gray-700 italic">{o.reason}</div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </section>
    </>
  )
}
