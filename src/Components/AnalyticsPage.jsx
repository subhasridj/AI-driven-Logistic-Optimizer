import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card"
import { Button } from "@/Components/ui/button"
import { Input } from "@/Components/ui/input"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const costData = [
  { name: "Jan", cost: 120 },
  { name: "Feb", cost: 140 },
  { name: "Mar", cost: 135 },
  { name: "Apr", cost: 150 },
  { name: "May", cost: 160 },
]

const timeData = [
  { name: "Jan", hours: 38 },
  { name: "Feb", hours: 36 },
  { name: "Mar", hours: 35 },
  { name: "Apr", hours: 37 },
  { name: "May", hours: 34 },
]

export default function AnalyticsPage() {
  return (
    <>
      <section className="mb-6">
        <h1 className="text-2xl font-semibold">Analytics & Reports</h1>
        <p className="text-gray-600 text-sm">Historical trends and performance metrics.</p>
      </section>

      <section className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        <Input placeholder="Date range (e.g., 2025-01-01 to 2025-05-31)" className="md:col-span-2" />
        <Button className="w-full md:w-auto">Apply</Button>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Cost Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="cost" fill="#3b82f6" name="Cost (k$)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Average Delivery Time</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="hours" stroke="#ef4444" name="Hours" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>

      <section className="mt-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm">Raw Data</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="secondary">Export CSV</Button>
              <Button>Print PDF</Button>
            </div>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-gray-600">
                <tr>
                  <th className="py-2">Month</th>
                  <th className="py-2">Cost (k$)</th>
                  <th className="py-2">Avg Time (h)</th>
                </tr>
              </thead>
              <tbody>
                {["Jan", "Feb", "Mar", "Apr", "May"].map((m, i) => (
                  <tr key={m} className="border-t border-gray-200">
                    <td className="py-2">{m}</td>
                    <td className="py-2">{costData[i].cost}</td>
                    <td className="py-2">{timeData[i].hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </section>
    </>
  )
}