import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card"
import { Button } from "@/Components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/Components/ui/dialog"

export function AIRecommendationsSnippet({ items }) {
  const [busyId, setBusyId] = useState(null)

  const onDecision = async (id, decision) => {
    setBusyId(id)
    // simulate API call
    await new Promise((r) => setTimeout(r, 600))
    setBusyId(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">AI Recommendations</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((r) => (
          <div key={r.id} className="rounded-md border border-gray-300 p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-medium">{r.action}</div>
                <div className="text-xs text-gray-500">
                  {r.impact} · Confidence: {(r.confidence * 100).toFixed(0)}%
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="secondary" size="sm">
                      Explain
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Why this recommendation?</DialogTitle>
                    </DialogHeader>
                    <div className="text-sm text-gray-500">{r.reasoning}</div>
                  </DialogContent>
                </Dialog>
                <Button size="sm" onClick={() => onDecision(r.id, "accept")} disabled={busyId === r.id}>
                  Accept
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => onDecision(r.id, "reject")}
                  disabled={busyId === r.id}
                >
                  Reject
                </Button>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
