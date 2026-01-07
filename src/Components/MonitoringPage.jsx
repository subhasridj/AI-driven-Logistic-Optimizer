import { MapPlaceholder } from "@/Components/MapPlaceholder"
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card"
import { Input } from "@/Components/ui/input"
import { Switch } from "@/Components/ui/switch"
import { useState } from "react"
import { Activity, Thermometer, Droplets, Wind, AlertTriangle, CheckCircle2, Clock } from "lucide-react"

export default function MonitoringPage() {
  const [weather, setWeather] = useState(true)

  // Sample sensor timeline data
  const sensorTimeline = [
    { time: "10:00", temp: 4.2, humidity: 65, vibration: 2.1, status: "normal" },
    { time: "10:15", temp: 4.1, humidity: 64, vibration: 1.8, status: "normal" },
    { time: "10:30", temp: 4.3, humidity: 66, vibration: 2.3, status: "normal" },
    { time: "10:45", temp: 7.8, humidity: 72, vibration: 4.2, status: "warning" },
    { time: "11:00", temp: 5.2, humidity: 68, vibration: 2.5, status: "normal" },
    { time: "11:15", temp: 4.8, humidity: 67, vibration: 2.0, status: "normal" },
    { time: "11:30", temp: 4.5, humidity: 65, vibration: 1.9, status: "normal" },
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-amber-500" />
      case "normal":
        return <CheckCircle2 className="w-4 h-4 text-green-500" />
      default:
        return <Activity className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "warning":
        return "border-amber-200 bg-amber-50"
      case "normal":
        return "border-green-200 bg-green-50"
      default:
        return "border-gray-200 bg-gray-50"
    }
  }

  return (
    <>
      <section className="mb-6">
        <h1 className="text-2xl font-semibold">Real-Time Monitoring</h1>
        <p className="text-gray-600 text-sm">
          Visualize live data streams across shipments, sensors, and weather.
        </p>
      </section>

      <section className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Switch checked={weather} onCheckedChange={setWeather} id="weather" />
            <label htmlFor="weather" className="text-sm">
              Weather Overlay
            </label>
          </div>
        </div>
        <div className="w-full md:w-80">
          <Input placeholder="Search shipment, route, or asset…" />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MapPlaceholder title={`Live Map ${weather ? "(Weather On)" : ""}`} height={480} />
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Data Streams</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "Temp/Humidity", icon: Thermometer, value: "4.5°C / 65%", status: "normal" },
              { name: "Vibration", icon: Activity, value: "2.1g", status: "normal" },
              { name: "Fuel Level", icon: Droplets, value: "78%", status: "normal" },
              { name: "Door Status", icon: Wind, value: "Closed", status: "normal" }
            ].map((s) => (
              <div key={s.name} className="rounded-md border border-gray-200 p-3 hover:bg-gray-50 transition-all duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <s.icon className="w-4 h-4 text-blue-600" />
                    <div className="text-sm font-medium">{s.name}</div>
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    s.status === "normal" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                  }`}>
                    {s.value}
                  </div>
                </div>
                <div className="text-xs text-gray-600 mt-1">Live feed: connected</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Shipment Tracking View
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">SHP-ABC-789 · ETA 14:20</div>
                <div className="text-xs text-gray-600">Refrigerated Container · Mumbai → Delhi</div>
              </div>
              <div className="flex items-center gap-2 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                <CheckCircle2 className="w-3 h-3" />
                In Transit
              </div>
            </div>
            
            {/* Enhanced IoT Sensor Timeline */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span>Sensor Timeline</span>
                <span>Last updated: 11:30 AM</span>
              </div>
              
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {sensorTimeline.map((reading, index) => (
                  <div 
                    key={index}
                    className={`p-3 rounded-lg border ${getStatusColor(reading.status)} transition-all duration-200 hover:shadow-sm`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3 text-gray-500" />
                        <span className="text-sm font-medium">{reading.time}</span>
                        {getStatusIcon(reading.status)}
                      </div>
                      <div className="text-xs text-gray-500">
                        {reading.status === "warning" ? "Temp Spike Detected" : "Normal"}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <Thermometer className="w-3 h-3 text-red-500" />
                        <span>{reading.temp}°C</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Droplets className="w-3 h-3 text-blue-500" />
                        <span>{reading.humidity}%</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Activity className="w-3 h-3 text-purple-500" />
                        <span>{reading.vibration}g</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Current Status Summary */}
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-blue-900">Current Status</div>
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                </div>
                <div className="text-xs text-blue-700 mt-1">
                  All parameters within normal range. Temperature stable at 4.5°C ±0.3°C
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Filters & Controls</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4">
            <div>
              <label className="text-xs text-gray-600 mb-2 block">Status</label>
              <Input placeholder="e.g., In-Transit, Delayed" />
            </div>
            <div>
              <label className="text-xs text-gray-600 mb-2 block">Route</label>
              <Input placeholder="e.g., ATL → JFK" />
            </div>
            <div>
              <label className="text-xs text-gray-600 mb-2 block">Container Type</label>
              <Input placeholder="e.g., Refrigerated, Dry" />
            </div>
            <div className="pt-2">
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md text-sm hover:bg-blue-700 transition-colors">
                Apply Filters
              </button>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  )
}