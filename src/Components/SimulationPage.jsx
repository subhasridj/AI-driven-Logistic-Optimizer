import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState, useEffect, useRef } from "react"
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Zap, 
  DollarSign, 
  Truck,
  TrendingUp,
  Target,
  BarChart3,
  Map,
  Ship,
  Route,
  Clock,
  Calendar
} from "lucide-react"

const data = [
  { name: "D0", baseline: 100, simulated: 102 },
  { name: "D1", baseline: 98, simulated: 110 },
  { name: "D2", baseline: 97, simulated: 103 },
  { name: "D3", baseline: 99, simulated: 101 },
  { name: "D4", baseline: 101, simulated: 108 },
  { name: "D5", baseline: 96, simulated: 105 },
  { name: "D6", baseline: 102, simulated: 112 },
]

// Indian Sea Routes - Major shipping routes in Indian Ocean
const indianSeaRoutes = {
  baseline: [
    // Mumbai to Singapore
    { route: "Mumbai-Singapore", coords: [[18.9388, 72.8354], [15.0, 75.0], [10.0, 80.0], [5.0, 90.0], [1.3521, 103.8198]], color: "#10b981", ports: ["Mumbai", "Singapore"] },
    // Chennai to Port Klang
    { route: "Chennai-Port Klang", coords: [[13.0827, 80.2707], [10.0, 85.0], [5.0, 95.0], [3.0, 101.7], [3.0022, 101.3932]], color: "#10b981", ports: ["Chennai", "Port Klang"] },
    // Kolkata to Colombo
    { route: "Kolkata-Colombo", coords: [[22.5726, 88.3639], [18.0, 86.0], [12.0, 82.0], [6.9271, 79.8612]], color: "#10b981", ports: ["Kolkata", "Colombo"] },
    // Mundra to Dubai
    { route: "Mundra-Dubai", coords: [[22.8333, 69.7167], [23.0, 65.0], [24.0, 60.0], [25.0, 55.0], [25.2048, 55.2708]], color: "#10b981", ports: ["Mundra", "Dubai"] },
    // Kochi to Male
    { route: "Kochi-Male", coords: [[9.9312, 76.2673], [7.0, 75.0], [4.1755, 73.5093]], color: "#10b981", ports: ["Kochi", "Male"] },
  ],
  simulated: [
    // Mumbai to Singapore (alternate route)
    { route: "Mumbai-Singapore Alt", coords: [[18.9388, 72.8354], [14.0, 73.0], [9.0, 78.0], [4.0, 88.0], [1.3521, 103.8198]], color: "#3b82f6", ports: ["Mumbai", "Singapore"] },
    // Chennai to Port Klang (alternate)
    { route: "Chennai-Port Klang Alt", coords: [[13.0827, 80.2707], [9.0, 83.0], [5.0, 92.0], [3.5, 99.0], [3.0022, 101.3932]], color: "#3b82f6", ports: ["Chennai", "Port Klang"] },
    // Kolkata to Colombo (direct)
    { route: "Kolkata-Colombo Direct", coords: [[22.5726, 88.3639], [15.0, 84.0], [6.9271, 79.8612]], color: "#3b82f6", ports: ["Kolkata", "Colombo"] },
    // Mundra to Dubai (faster)
    { route: "Mundra-Dubai Direct", coords: [[22.8333, 69.7167], [24.0, 62.0], [25.2048, 55.2708]], color: "#3b82f6", ports: ["Mundra", "Dubai"] },
    // Kochi to Male (direct)
    { route: "Kochi-Male", coords: [[9.9312, 76.2673], [6.0, 74.5], [4.1755, 73.5093]], color: "#3b82f6", ports: ["Kochi", "Male"] },
    // New route: Visakhapatnam to Yangon
    { route: "Visakhapatnam-Yangon", coords: [[17.6869, 83.2185], [15.0, 90.0], [16.8661, 96.1951]], color: "#3b82f6", ports: ["Visakhapatnam", "Yangon"] },
  ]
};

// Major Indian ports
const indianPorts = [
  { name: "Mumbai", coords: [18.9388, 72.8354], type: "major" },
  { name: "Chennai", coords: [13.0827, 80.2707], type: "major" },
  { name: "Kolkata", coords: [22.5726, 88.3639], type: "major" },
  { name: "Mundra", coords: [22.8333, 69.7167], type: "major" },
  { name: "Kochi", coords: [9.9312, 76.2673], type: "medium" },
  { name: "Visakhapatnam", coords: [17.6869, 83.2185], type: "medium" },
  { name: "Kandla", coords: [23.0333, 70.2167], type: "medium" },
  { name: "Tuticorin", coords: [8.7642, 78.1348], type: "medium" },
];

// LeafletMap Component
function LeafletMap({ routes, title, height = 300 }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Load Leaflet CSS and JS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
    document.head.appendChild(link);

    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
    script.async = true;
    
    script.onload = () => {
      if (!window.L || mapInstanceRef.current) return;

      // Initialize map centered on Indian Ocean
      const map = window.L.map(mapRef.current, {
        zoomControl: true,
        scrollWheelZoom: true,
      }).setView([10.0, 80.0], 5);

      // Add OpenStreetMap tiles
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      // Add routes
      routes.forEach(route => {
        const polyline = window.L.polyline(route.coords, {
          color: route.color,
          weight: 3,
          opacity: 0.7,
          smoothFactor: 1
        }).addTo(map);

        polyline.bindPopup(`<b>${route.route}</b><br/>${route.ports.join(' → ')}`);
      });

      // Add port markers
      indianPorts.forEach(port => {
        const icon = window.L.divIcon({
          className: 'custom-port-marker',
          html: `<div style="background: ${port.type === 'major' ? '#ef4444' : '#f59e0b'}; width: ${port.type === 'major' ? '12px' : '8px'}; height: ${port.type === 'major' ? '12px' : '8px'}; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6],
        });

        window.L.marker(port.coords, { icon })
          .addTo(map)
          .bindPopup(`<b>${port.name}</b><br/>Port Type: ${port.type}`);
      });

      mapInstanceRef.current = map;

      // Fit bounds to show all routes
      const allCoords = routes.flatMap(r => r.coords);
      if (allCoords.length > 0) {
        map.fitBounds(allCoords);
      }
    };

    document.head.appendChild(script);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [routes]);

  return (
    <div className="relative bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
      <div className="absolute top-2 left-2 z-[1000] bg-white px-3 py-1.5 rounded shadow-md">
        <span className="text-xs font-semibold text-gray-700">{title}</span>
      </div>
      <div ref={mapRef} style={{ height: `${height}px`, width: '100%' }} />
    </div>
  );
}

// Route Summary Cards Component
function RouteSummaryCards() {
  const baselineRoutes = indianSeaRoutes.baseline;
  const simulatedRoutes = indianSeaRoutes.simulated;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Baseline Routes Card */}
      <Card className="bg-white border shadow-sm hover:shadow-md transition-shadow duration-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-gray-900 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <Route className="w-4 h-4 text-green-600" />
            Baseline Routes
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600">Total Routes:</span>
              <span className="font-semibold">{baselineRoutes.length}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600">Avg Distance:</span>
              <span className="font-semibold">1,850 km</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600">Ports Covered:</span>
              <span className="font-semibold">8</span>
            </div>
            <div className="pt-2 border-t border-gray-100">
              <div className="text-xs text-gray-500 font-medium mb-1">Key Routes:</div>
              <div className="space-y-1">
                {baselineRoutes.slice(0, 3).map((route, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs">
                    <Ship className="w-3 h-3 text-gray-400" />
                    <span className="truncate">{route.ports.join(' → ')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Simulated Routes Card */}
      <Card className="bg-white border shadow-sm hover:shadow-md transition-shadow duration-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-gray-900 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <Route className="w-4 h-4 text-blue-600" />
            Simulated Routes
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600">Total Routes:</span>
              <span className="font-semibold text-blue-600">{simulatedRoutes.length}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600">Avg Distance:</span>
              <span className="font-semibold text-blue-600">1,620 km</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600">Ports Covered:</span>
              <span className="font-semibold text-blue-600">9</span>
            </div>
            <div className="pt-2 border-t border-gray-100">
              <div className="text-xs text-gray-500 font-medium mb-1">New Routes:</div>
              <div className="space-y-1">
                {simulatedRoutes.filter(route => route.route.includes('Alt') || route.route.includes('Direct') || route.route.includes('Yangon')).slice(0, 3).map((route, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs">
                    <Ship className="w-3 h-3 text-blue-400" />
                    <span className="truncate">{route.ports.join(' → ')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Line Chart Component
function LineChart({ data }) {
  const maxValue = Math.max(...data.flatMap(d => [d.baseline, d.simulated])) * 1.1;
  const minValue = Math.min(...data.flatMap(d => [d.baseline, d.simulated])) * 0.9;

  const getPathData = (type) => {
    return data.map((point, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - ((point[type] - minValue) / (maxValue - minValue)) * 100;
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 rounded-lg p-4 border">
      <div className="flex justify-between items-center mb-4">
        <div className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <BarChart3 className="w-4 h-4" />
          Performance Comparison
        </div>
        <div className="flex gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-0.5 bg-green-500 rounded-full"></div>
            <span>Baseline</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-0.5 bg-blue-500 rounded-full"></div>
            <span>Simulated</span>
          </div>
        </div>
      </div>
      
      <div className="flex-1 relative min-h-0">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          {[0, 25, 50, 75, 100].map((position) => (
            <line
              key={`grid-${position}`}
              x1="0"
              y1={position}
              x2="100"
              y2={position}
              stroke="#f0f0f0"
              strokeWidth="0.5"
            />
          ))}
          
          {[0, 50, 100].map((position) => (
            <text
              key={`label-${position}`}
              x="-5"
              y={position}
              textAnchor="end"
              dominantBaseline="middle"
              className="text-[2px] fill-gray-500"
            >
              {Math.round(minValue + ((100 - position) / 100) * (maxValue - minValue))}
            </text>
          ))}

          <path
            d={getPathData('baseline')}
            fill="none"
            stroke="#10b981"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d={getPathData('simulated')}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {data.map((point, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - ((point.baseline - minValue) / (maxValue - minValue)) * 100;
            return (
              <circle
                key={`baseline-${index}`}
                cx={x}
                cy={y}
                r="0.8"
                fill="#10b981"
              />
            );
          })}

          {data.map((point, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - ((point.simulated - minValue) / (maxValue - minValue)) * 100;
            return (
              <circle
                key={`simulated-${index}`}
                cx={x}
                cy={y}
                r="0.8"
                fill="#3b82f6"
              />
            );
          })}

          {data.map((point, index) => {
            const x = (index / (data.length - 1)) * 100;
            return (
              <text
                key={`x-label-${index}`}
                x={x}
                y="105"
                textAnchor="middle"
                dominantBaseline="hanging"
                className="text-[2px] fill-gray-500"
              >
                {point.name}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// Metrics Cards Component
function MetricsComparison({ data }) {
  const baselineAvg = data.reduce((sum, d) => sum + d.baseline, 0) / data.length;
  const simulatedAvg = data.reduce((sum, d) => sum + d.simulated, 0) / data.length;
  const improvement = ((simulatedAvg - baselineAvg) / baselineAvg) * 100;
  const bestDayIndex = data.findIndex(d => d.simulated === Math.max(...data.map(d => d.simulated)));

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card className="bg-white border shadow-sm hover:shadow-md transition-shadow duration-200">
        <CardContent className="p-4 flex flex-col items-center justify-center text-center h-24">
          <div className="text-xs text-gray-500 font-medium mb-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            Baseline Avg
          </div>
          <div className="text-xl font-bold text-green-600">{baselineAvg.toFixed(1)}</div>
        </CardContent>
      </Card>
      <Card className="bg-white border shadow-sm hover:shadow-md transition-shadow duration-200">
        <CardContent className="p-4 flex flex-col items-center justify-center text-center h-24">
          <div className="text-xs text-gray-500 font-medium mb-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            Simulated Avg
          </div>
          <div className="text-xl font-bold text-blue-600">{simulatedAvg.toFixed(1)}</div>
        </CardContent>
      </Card>
      <Card className="bg-white border shadow-sm hover:shadow-md transition-shadow duration-200">
        <CardContent className="p-4 flex flex-col items-center justify-center text-center h-24">
          <div className="text-xs text-gray-500 font-medium mb-2 flex items-center gap-1">
            <Zap className="w-3 h-3" />
            Improvement
          </div>
          <div className={`text-xl font-bold ${improvement >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {improvement >= 0 ? '+' : ''}{improvement.toFixed(1)}%
          </div>
        </CardContent>
      </Card>
      <Card className="bg-white border shadow-sm hover:shadow-md transition-shadow duration-200">
        <CardContent className="p-4 flex flex-col items-center justify-center text-center h-24">
          <div className="text-xs text-gray-500 font-medium mb-2 flex items-center gap-1">
            <Target className="w-3 h-3" />
            Best Day
          </div>
          <div className="text-xl font-bold text-purple-600">D{bestDayIndex}</div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function SimulationPage() {
  const [running, setRunning] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <section className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Scenario Simulation</h1>
          <p className="text-gray-600 mt-1">Run what-if analyses and compare outcomes.</p>
        </section>

        <div className="flex gap-6">
          {/* Left Column - Controls - Fixed and elevated */}
          <div className="w-80 flex-shrink-0">
            <Card className="shadow-2xl border-gray-300 sticky top-20 transform transition-all duration-200 hover:shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader className="pb-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  Scenario Setup
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1 block flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      Disruption Event
                    </label>
                    <Input placeholder="e.g., Close Port X for 24h" className="border-gray-300 focus:border-blue-500 transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1 block flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      Cost Change
                    </label>
                    <Input placeholder="e.g., +15% fuel cost" className="border-gray-300 focus:border-blue-500 transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1 block flex items-center gap-1">
                      <Truck className="w-3 h-3" />
                      Affected Assets
                    </label>
                    <Input placeholder="Routes or assets" className="border-gray-300 focus:border-blue-500 transition-colors" />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 pt-2">
                  <Button 
                    onClick={() => setRunning(!running)}
                    className={`w-full transition-all duration-200 ${
                      running 
                        ? "bg-green-600 hover:bg-green-700 shadow-lg shadow-green-200" 
                        : "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200"
                    }`}
                  >
                    {running ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Running...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Run Simulation
                      </>
                    )}
                  </Button>
                  <div className="grid grid-cols-2 gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setRunning(false)} 
                      className="border-gray-300 hover:bg-gray-50 transition-colors"
                    >
                      <Pause className="w-4 h-4 mr-2" />
                      Pause
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setRunning(false)} 
                      className="border-red-300 text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset
                    </Button>
                  </div>
                </div>
                
                <div className="text-xs text-gray-500 pt-3 border-t border-gray-200">
                  <p className="font-medium mb-1 flex items-center gap-1">
                    <BarChart3 className="w-3 h-3" />
                    API Endpoints:
                  </p>
                  <p>POST /api/simulations - Start</p>
                  <p>PATCH /api/simulations - Pause</p>
                  <p>DELETE /api/simulations - Reset</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Visualizations */}
          <div className="flex-1 space-y-6 min-w-0">
            {/* Metrics Cards */}
            <MetricsComparison data={data} />
            
            {/* Route Summary Cards - Added above the graph */}
            {/* <RouteSummaryCards /> */}
            
            {/* Chart Card */}
            <Card className="shadow-lg border-gray-200 hover:shadow-xl transition-shadow duration-200">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Performance Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <LineChart data={data} />
                </div>
              </CardContent>
            </Card>

            {/* Maps Card */}
            {/* // Maps Card - Updated section */}
            <Card className="shadow-lg border-gray-200 hover:shadow-xl transition-shadow duration-200">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Map className="w-5 h-5 text-blue-600" />
                  Route Visualization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Baseline Routes Map */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        Baseline Routes
                      </h3>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {indianSeaRoutes.baseline.length} routes
                      </span>
                    </div>
                    <LeafletMap 
                      routes={indianSeaRoutes.baseline}
                      height={300}
                    />
                    <div className="text-xs text-gray-600 space-y-1">
                      <div className="flex items-center gap-2">
                        <Ship className="w-3 h-3 text-green-600" />
                        <span>Traditional shipping lanes</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3 text-gray-500" />
                        <span>Established routes with historical data</span>
                      </div>
                    </div>
                  </div>

                  {/* Simulated Routes Map */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                        Simulated Routes
                      </h3>
                      <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">
                        {indianSeaRoutes.simulated.length} routes
                      </span>
                    </div>
                    <LeafletMap 
                      routes={indianSeaRoutes.simulated}
                      height={300}
                    />
                    <div className="text-xs text-gray-600 space-y-1">
                      <div className="flex items-center gap-2">
                        <Zap className="w-3 h-3 text-blue-600" />
                        <span>Optimized and alternative paths</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-3 h-3 text-green-500" />
                        <span>Improved efficiency and coverage</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Comparison Summary */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4 text-blue-600" />
                    Route Optimization Summary
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">{indianSeaRoutes.simulated.length}</div>
                      <div className="text-gray-600">Total Routes</div>
                      <div className="text-green-600 text-xs">+{indianSeaRoutes.simulated.length - indianSeaRoutes.baseline.length}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">9</div>
                      <div className="text-gray-600">Ports Covered</div>
                      <div className="text-green-600 text-xs">+1</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">1,620 km</div>
                      <div className="text-gray-600">Avg Distance</div>
                      <div className="text-green-600 text-xs">-230 km</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">12.4%</div>
                      <div className="text-gray-600">Efficiency Gain</div>
                      <div className="text-green-600 text-xs">Improved</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}