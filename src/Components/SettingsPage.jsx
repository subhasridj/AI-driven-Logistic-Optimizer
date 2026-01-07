import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card"
import { Input } from "@/Components/ui/input"
import { Button } from "@/Components/ui/button"
import { Switch } from "@/Components/ui/switch"
import { useState } from "react"

export default function SettingsPage() {
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [tempThreshold, setTempThreshold] = useState("Temp alert > 5°C")
  const [delayThreshold, setDelayThreshold] = useState("Delay alert > 6h")

  const dataSources = [
    { name: "Weather API", status: "Connected" },
    { name: "Carrier API", status: "Connected" },
    { name: "Traffic API", status: "Disconnected" },
  ]

  const users = [
    { email: "ops.manager@company.com", role: "Admin" },
    { email: "planner@company.com", role: "Manager" },
  ]

  const handleSaveThresholds = () => {
    alert(`Thresholds saved:\n- ${tempThreshold}\n- ${delayThreshold}\n- Email alerts: ${emailAlerts ? 'On' : 'Off'}`)
  }

  return (
    <>
      <section className="mb-6">
        <h1 className="text-2xl font-semibold">Settings & Configuration</h1>
        <p className="text-gray-600 text-sm">Manage integrations, thresholds, and user roles.</p>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm">Data Sources</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {dataSources.map((s) => (
              <div key={s.name} className="flex items-center justify-between rounded-md border border-gray-300 p-3">
                <div className="text-sm">{s.name}</div>
                <div className="flex items-center gap-2">
                  <div
                    className={`text-xs ${s.status === "Connected" ? "text-emerald-600" : "text-red-600"}`}
                  >
                    {s.status}
                  </div>
                  <div 
                    className={`w-2 h-2 rounded-full ${s.status === "Connected" ? "bg-emerald-600" : "bg-red-600"}`}
                  />
                </div>
              </div>
            ))}
            <Button className="w-full">Add Data Source</Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm">Alert Thresholds</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input 
              placeholder="Temp alert > 5°C" 
              value={tempThreshold}
              onChange={(e) => setTempThreshold(e.target.value)}
            />
            <Input 
              placeholder="Delay alert > 6h" 
              value={delayThreshold}
              onChange={(e) => setDelayThreshold(e.target.value)}
            />
            <div className="flex items-center gap-2">
              <Switch 
                id="emailAlerts" 
                checked={emailAlerts} 
                onCheckedChange={setEmailAlerts}
              />
              <label htmlFor="emailAlerts" className="text-sm">
                Email alerts
              </label>
            </div>
            <Button onClick={handleSaveThresholds}>Save Thresholds</Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm">Users & Roles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {users.map((user) => (
              <div key={user.email} className="rounded-md border border-gray-300 p-3">
                <div className="text-sm font-medium">{user.email}</div>
                <div className="text-xs text-gray-600">Role: {user.role}</div>
              </div>
            ))}
            <Button className="w-full">Add User</Button>
          </CardContent>
        </Card>
      </section>

      <section className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">System Information</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Version:</span>
                <span className="font-medium">v2.1.4</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Last Updated:</span>
                <span className="font-medium">2025-01-15</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Uptime:</span>
                <span className="font-medium">99.8%</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Data Storage:</span>
                <span className="font-medium">847 GB / 1 TB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">API Calls (24h):</span>
                <span className="font-medium">15,847</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Active Sessions:</span>
                <span className="font-medium">23</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  )
}
