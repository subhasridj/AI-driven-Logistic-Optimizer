// src/components/KpiCard.jsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function KpiCard({
  title,
  value,
  delta,
  deltaTone = "positive",
}) {
  const toneClass =
    deltaTone === "positive"
      ? "text-emerald-600"
      : deltaTone === "negative"
        ? "text-red-600"
        : "text-gray-500"

  return (
    <Card className="hover:shadow-sm transition-shadow">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-gray-500">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-2xl font-semibold">{value}</div>
        {delta && <div className={`text-xs ${toneClass}`}>{delta}</div>}
      </CardContent>
    </Card>
  )
}
