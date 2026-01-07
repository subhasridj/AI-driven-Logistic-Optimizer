import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card"
import { Button } from "@/Components/ui/button"
import { Input } from "@/Components/ui/input"
import { Switch } from "@/Components/ui/switch"
import { useState } from "react"

// Import icons - using lucide-react instead of lucicon-react
import { 
  Search, 
  Plus, 
  Play, 
  Pause, 
  Trash2, 
  Download, 
  Upload,
  BarChart3,
  Settings,
  Sparkles
} from "lucide-react"

const initialModels = [
  {
    id: "mdl-01",
    name: "Anomaly Detector",
    version: "v2.0",
    status: "Active",
    updated: "2025-10-01",
    deployed: true,
    accuracy: 94.2,
    latency: "45ms",
    type: "Classification",
    description: "Detects anomalies in real-time data streams"
  },
  {
    id: "mdl-02",
    name: "Shipment ETA Predictor",
    version: "v1.4",
    status: "Testing",
    updated: "2025-09-22",
    deployed: false,
    accuracy: 87.5,
    latency: "120ms",
    type: "Regression",
    description: "Predicts delivery times with high precision"
  },
  {
    id: "mdl-03",
    name: "Demand Forecast",
    version: "v3.1",
    status: "Active",
    updated: "2025-10-05",
    deployed: true,
    accuracy: 91.8,
    latency: "80ms",
    type: "Time Series",
    description: "Forecasts product demand across regions"
  }
]

export default function ModelManagementPage() {
  const [models, setModels] = useState(initialModels)
  const [newModel, setNewModel] = useState({ 
    name: "", 
    version: "", 
    deployed: true,
    type: "Classification",
    description: ""
  })
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const handleInput = (field, value) => {
    setNewModel({ ...newModel, [field]: value })
  }

  const handleAddModel = () => {
    if (!newModel.name || !newModel.version) return
    
    const newModelData = {
      id: `mdl-${Math.floor(100 + Math.random() * 900)}`,
      name: newModel.name,
      version: newModel.version,
      status: newModel.deployed ? "Active" : "Testing",
      updated: new Date().toISOString().slice(0, 10),
      deployed: newModel.deployed,
      accuracy: Math.floor(80 + Math.random() * 20),
      latency: `${Math.floor(30 + Math.random() * 150)}ms`,
      type: newModel.type,
      description: newModel.description
    }
    
    setModels([newModelData, ...models])
    setNewModel({ 
      name: "", 
      version: "", 
      deployed: true, 
      type: "Classification",
      description: "" 
    })
  }

  const toggleDeploy = (id) => {
    setModels(models.map(m =>
      m.id === id
        ? { 
            ...m, 
            deployed: !m.deployed, 
            status: !m.deployed ? "Active" : "Testing",
            updated: new Date().toISOString().slice(0, 10)
          }
        : m
    ))
  }

  const deleteModel = (id) => {
    setModels(models.filter(m => m.id !== id))
  }

  const filteredModels = models.filter(model => {
    const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         model.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === "all" || 
                         (filterStatus === "active" && model.deployed) ||
                         (filterStatus === "testing" && !model.deployed)
    return matchesSearch && matchesFilter
  })

  const getTypeColor = (type) => {
    const colors = {
      Classification: "bg-blue-100 text-blue-800 border-blue-200",
      Regression: "bg-green-100 text-green-800 border-green-200",
      "Time Series": "bg-purple-100 text-purple-800 border-purple-200",
      Clustering: "bg-orange-100 text-orange-800 border-orange-200"
    }
    return colors[type] || "bg-gray-100 text-gray-800 border-gray-200"
  }

  const getStatusColor = (status) => {
    return status === "Active" 
      ? "bg-green-100 text-green-800 border-green-200" 
      : "bg-yellow-100 text-yellow-800 border-yellow-200"
  }

  // Custom Badge component
  const Badge = ({ children, className = "", variant = "default" }) => {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"
    
    const variantClasses = {
      default: "bg-gray-100 text-gray-800 border-gray-200",
      secondary: "bg-blue-100 text-blue-800 border-blue-200",
      success: "bg-green-100 text-green-800 border-green-200",
      warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
      destructive: "bg-red-100 text-red-800 border-red-200"
    }
    
    return (
      <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
        {children}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Sparkles className="h-6 w-6 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Model Management</h1>
        </div>
        <p className="text-gray-600 max-w-2xl">
          Manage and monitor your machine learning models. Deploy, test, and track performance of all your operational intelligence models in one place.
        </p>
      </div>

      {/* Stats Overview */}
{/* Stats Overview */}
<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
  <Card className="bg-white/80 backdrop-blur-sm border-blue-200">
    <CardContent className="p-6">
      <div className="flex items-center justify-between mt-4">
        <div>
          <p className="text-sm font-medium text-gray-600 ">Total Models</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{models.length}</p>
        </div>
        <BarChart3 className="h-10 w-10 text-blue-500" />
      </div>
    </CardContent>
  </Card>
  
  <Card className="bg-white/80 backdrop-blur-sm border-green-200">
    <CardContent className="p-6">
      <div className="flex items-center justify-between mt-4">
        <div>
          <p className="text-sm font-medium text-gray-600">Active</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">
            {models.filter(m => m.deployed).length}
          </p>
        </div>
        <Play className="h-10 w-10 text-green-500" />
      </div>
    </CardContent>
  </Card>
  
  <Card className="bg-white/80 backdrop-blur-sm border-yellow-200">
    <CardContent className="p-6">
      <div className="flex items-center justify-between mt-4">
        <div>
          <p className="text-sm font-medium text-gray-600">Testing</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">
            {models.filter(m => !m.deployed).length}
          </p>
        </div>
        <Pause className="h-10 w-10 text-yellow-500" />
      </div>
    </CardContent>
  </Card>
  
  <Card className="bg-white/80 backdrop-blur-sm border-purple-200">
    <CardContent className="p-6">
      <div className="flex items-center justify-between mt-4">
        <div>
          <p className="text-sm font-medium text-gray-600">Avg Accuracy</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">
            {Math.round(models.reduce((acc, m) => acc + m.accuracy, 0) / models.length)}%
          </p>
        </div>
        <Settings className="h-10 w-10 text-purple-500" />
      </div>
    </CardContent>
  </Card>
</div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Add Model Card */}
        <Card className="xl:col-span-1 bg-white/90 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Plus className="h-5 w-5 text-blue-600" />
              Register New Model
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Input
                placeholder="Model Name"
                value={newModel.name}
                onChange={e => handleInput("name", e.target.value)}
                className="bg-white"
              />
              <Input
                placeholder="Version (e.g., v1.0)"
                value={newModel.version}
                onChange={e => handleInput("version", e.target.value)}
                className="bg-white"
              />
              <select 
                value={newModel.type}
                onChange={e => handleInput("type", e.target.value)}
                className="w-full p-2 border rounded-md bg-white text-sm"
              >
                <option value="Classification">Classification</option>
                <option value="Regression">Regression</option>
                <option value="Time Series">Time Series</option>
                <option value="Clustering">Clustering</option>
              </select>
              <textarea
                placeholder="Model description..."
                value={newModel.description}
                onChange={e => handleInput("description", e.target.value)}
                className="w-full p-2 border rounded-md bg-white text-sm resize-none h-20"
              />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <label htmlFor="deploySwitch" className="text-sm font-medium text-gray-700">
                  Deploy on Save
                </label>
                <p className="text-xs text-gray-500">Model will be active immediately</p>
              </div>
              <Switch
                id="deploySwitch"
                checked={newModel.deployed}
                onCheckedChange={val => handleInput("deployed", val)}
              />
            </div>
            
            <Button 
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
              onClick={handleAddModel}
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Model
            </Button>
            
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                <Upload className="h-4 w-4 mr-2" />
                Import
              </Button>
              <Button variant="outline" className="flex-1">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Models List Card */}
        <Card className="xl:col-span-2 bg-white/90 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <CardTitle className="text-lg">Model Inventory</CardTitle>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search models..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white w-full sm:w-64"
                  />
                </div>
                <select 
                  value={filterStatus}
                  onChange={e => setFilterStatus(e.target.value)}
                  className="p-2 border rounded-md bg-white text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="testing">Testing</option>
                </select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredModels.length === 0 ? (
              <div className="text-center py-12">
                <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No models found</p>
                <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredModels.map(model => (
                  <div 
                    key={model.id} 
                    className="rounded-xl border border-gray-200 p-4 hover:shadow-md transition-all duration-200 bg-white"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                              {model.name}
                              <span className="text-sm font-normal text-gray-500">{model.version}</span>
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">{model.description}</p>
                          </div>
                          <Badge variant={model.status === "Active" ? "success" : "warning"}>
                            {model.status}
                          </Badge>
                        </div>
                        
                        <div className="flex flex-wrap gap-4 mt-3">
                          <div className="flex items-center gap-2">
                            <Badge className={getTypeColor(model.type)}>
                              {model.type}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-500">
                            <span className="font-medium">Accuracy:</span> {model.accuracy}%
                          </div>
                          <div className="text-sm text-gray-500">
                            <span className="font-medium">Latency:</span> {model.latency}
                          </div>
                          <div className="text-sm text-gray-500">
                            <span className="font-medium">Updated:</span> {model.updated}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                        <Button
                          size="sm"
                          variant={model.deployed ? "outline" : "default"}
                          onClick={() => toggleDeploy(model.id)}
                          className="flex items-center gap-2"
                        >
                          {model.deployed ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                          {model.deployed ? "Undeploy" : "Deploy"}
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => deleteModel(model.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}