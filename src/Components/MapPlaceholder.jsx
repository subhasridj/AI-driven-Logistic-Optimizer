import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card"
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect } from 'react'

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

export function MapPlaceholder({
  title = "Live Map",
  height = 360,
}) {
  const defaultPosition = [19.0760, 72.8777] // Mumbai coordinates

  useEffect(() => {
    // Force higher z-index for Leaflet popups and controls
    const style = document.createElement('style')
    style.textContent = `
      .leaflet-popup {
        z-index: 9999 !important;
      }
      .leaflet-control {
        z-index: 9999 !important;
      }
      .leaflet-top,
      .leaflet-bottom {
        z-index: 9999 !important;
      }
      .leaflet-pane {
        z-index: 1 !important;
      }
    `
    document.head.appendChild(style)

    return () => {
      document.head.removeChild(style)
    }
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div
          className="w-full rounded-md border border-dashed border-gray-300 overflow-hidden"
          style={{ height, position: 'relative', zIndex: 1 }}
        >
          <MapContainer
            center={defaultPosition}
            zoom={13}
            style={{ 
              height: '100%', 
              width: '100%',
              position: 'relative',
              zIndex: 1
            }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={defaultPosition} icon={customIcon}>
              <Popup>
                <div className="text-sm">
                  Mumbai, India <br /> Central location for supply chain monitoring.
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>
        <div className="mt-2 text-xs text-gray-500">
          Interactive Leaflet map showing routes, vehicles, and locations in Mumbai.
          Add layers for routes, vehicles, and optional weather radar.
        </div>
      </CardContent>
    </Card>
  )
}