import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card"
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

// Create a custom icon to avoid the default marker issue
import L from 'leaflet'

const customIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

// Incident locations data
const incidentLocations = {
  a1: [22.5552, 114.1043], // Shenzhen Port coordinates
  a2: [35.0, -40.0], // Mid-Atlantic coordinates
}

// Map component
function IncidentMap({ incidentId, location, height = 280 }) {
  const position = incidentLocations[incidentId] || [22.5552, 114.1043]

  return (
    <div style={{ height: `${height}px` }} className="rounded-lg overflow-hidden">
      <MapContainer
        center={position}
        zoom={8}
        style={{ height: '100%', width: '100%' }}
      >
        {/* Option 1: OpenStreetMap with English labels */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Option 2: CartoDB Voyager (English labels by default) */}
        {/* <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        /> */}
        
        {/* Option 3: OpenStreetMap with specific English language */}
        {/* <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        /> */}
        
        <Marker position={position} icon={customIcon}>
          <Popup>
            <div className="text-sm">
              <strong>{location}</strong>
              <br />
              Incident location
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}

const alerts = [
  {
    id: "a1",
    severity: "Critical",
    title: "Port closure at SZX",
    what: "Naval traffic halted due to safety inspection.",
    assets: ["SHP-ABC", "SHP-992", "TRK-44"],
    location: "Shenzhen Port",
    suggestions: ["Reroute via HKG", "Hold at origin for 6h"],
  },
  {
    id: "a2",
    severity: "Warning",
    title: "Storm near Atlantic route",
    what: "Weather radar indicates severe cells forming.",
    assets: ["VSL-22"],
    location: "Mid-Atlantic",
    suggestions: ["Adjust course 50nm south", "Delay departure by 2h"],
  },
]

export default function AlertsPage() {
  const [selectedAlert, setSelectedAlert] = React.useState(alerts[0])

  return (
    <>
      <section className="mb-6">
        <h1 className="text-2xl font-semibold">Disruptions & Alerts</h1>
        <p className="text-sm text-gray-600">Real-time notifications for incidents and impacts.</p>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm">Alerts Feed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((alert) => (
              <div 
                key={alert.id} 
                className={`rounded-md border p-3 hover:bg-gray-100 transition cursor-pointer ${
                  selectedAlert.id === alert.id ? 'bg-blue-50 border-blue-200' : ''
                }`}
                onClick={() => setSelectedAlert(alert)}
              >
                <div className="text-sm font-medium">{alert.title}</div>
                <div className={`text-xs ${
                  alert.severity === 'Critical' ? 'text-red-600' : 'text-yellow-600'
                }`}>
                  {alert.severity}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm">Incident Detail</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="text-sm font-medium">{selectedAlert.title}</div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  selectedAlert.severity === 'Critical' 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {selectedAlert.severity}
                </span>
              </div>
              
              <div className="text-xs text-gray-600 mt-1">What happened</div>
              <p className="text-sm">{selectedAlert.what}</p>
              
              <div className="text-xs text-gray-600 mt-3">Impacted assets</div>
              <ul className="list-disc pl-5 text-sm">
                {selectedAlert.assets.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              
              <div className="text-xs text-gray-600 mt-3">Suggested actions</div>
              <ul className="list-disc pl-5 text-sm">
                {selectedAlert.suggestions.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <div className="text-xs text-gray-600 mb-2">Location: {selectedAlert.location}</div>
              <IncidentMap 
                incidentId={selectedAlert.id} 
                location={selectedAlert.location}
                height={280}
              />
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  )
}