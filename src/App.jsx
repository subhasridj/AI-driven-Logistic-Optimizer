import { BrowserRouter, Routes, Route } from "react-router-dom"
import AppShell from "./Components/AppShell"
import AlertsPage from "./Components/AlertsPage"
import { AIRecommendationsSnippet } from "./Components/AIRecommendationsSnippet"
import AnalyticsPage from "./Components/AnalyticsPage"
import MonitoringPage from "./Components/MonitoringPage"
import SimulationPage from "./Components/SimulationPage"
import SettingsPage from "./Components/SettingsPage"
import ManualOverridePage from "./Components/ManualOverridePage"
import ModelManagementPage from "./Components/ModelManagementPage"
import HomePage from "./Components/HomePage"

// Sample data for AI recommendations
const sampleRecommendations = [
  {
    id: "1",
    action: "Reroute shipment via alternate port",
    impact: "Saves 2 days delivery time",
    confidence: 0.87,
    reasoning: "Current port experiencing delays due to weather. Alternate port has capacity and better forecast."
  },
  {
    id: "2", 
    action: "Increase inventory buffer",
    impact: "Reduces stockout risk by 15%",
    confidence: 0.92,
    reasoning: "Historical data shows demand spike during this period. Current inventory levels insufficient."
  },
  {
    id: "3",
    action: "Switch to rail transport",
    impact: "Reduces costs by 12%",
    confidence: 0.78,
    reasoning: "Road transport costs increased due to fuel prices. Rail capacity available on this route."
  }
]

function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600 mt-2">Operations Suite Overview</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AIRecommendationsSnippet items={sampleRecommendations} />
        <div className="bg-gray-100 p-6 rounded-lg">
          <h3 className="font-semibold mb-2">Quick Stats</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Active Shipments</span>
              <span className="font-medium">247</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Alerts</span>
              <span className="font-medium text-red-600">3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">On Time</span>
              <span className="font-medium text-green-600">94%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Full AI Recommendations Page
function AIRecommendationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">AI Recommendations</h1>
        <p className="text-gray-600 mt-2">Intelligent suggestions to optimize your operations</p>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        <AIRecommendationsSnippet items={sampleRecommendations} />
        
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="font-semibold mb-2">How it works</h3>
          <p className="text-sm text-gray-600">
            Our AI analyzes historical data, current conditions, and predictive models to suggest 
            optimal actions for your supply chain operations.
          </p>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/monitoring" element={<MonitoringPage />} />
          <Route path="/simulation" element={<SimulationPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/recommendations" element={<AIRecommendationsPage />} />
          <Route path="/overrides" element={<ManualOverridePage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/models" element={<ModelManagementPage />} />
          <Route path="/models" element={
            <div>
              <h1 className="text-2xl font-bold mb-4">Model Management</h1>
              <div className="bg-white p-6 rounded-lg border">
                <p className="text-gray-600">Manage and monitor AI/ML model performance.</p>
              </div>
            </div>
          } />
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}

export default App