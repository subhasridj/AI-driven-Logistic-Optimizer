import { Card, CardHeader, CardContent, CardTitle } from "@/Components/ui/card"
import { Button } from "@/Components/ui/button"
import { ArrowUp, ArrowDown, TrendingUp, Zap, Clock, Shield, Target, Play, BarChart3, PieChart, Activity } from "lucide-react"
import { useState } from "react"

// Modern Area Chart Component
function ModernAreaChart() {
  const [activeIndex, setActiveIndex] = useState(null);
  
  const data = [
    { month: 'Jan', profit: 32, preAI: 25 },
    { month: 'Feb', profit: 45, preAI: 35 },
    { month: 'Mar', profit: 38, preAI: 32 },
    { month: 'Apr', profit: 52, preAI: 41 },
    { month: 'May', profit: 61, preAI: 48 },
    { month: 'Jun', profit: 68, preAI: 53 },
    { month: 'Jul', profit: 72, preAI: 56 },
    { month: 'Aug', profit: 78, preAI: 61 },
    { month: 'Sep', profit: 85, preAI: 66 },
    { month: 'Oct', profit: 82, preAI: 64 },
    { month: 'Nov', profit: 88, preAI: 69 },
    { month: 'Dec', profit: 95, preAI: 74 }
  ];

  const maxProfit = Math.max(...data.map(d => d.profit));
  
  return (
    <div className="w-full bg-gradient-to-br from-blue-50/80 to-indigo-50/60 rounded-2xl p-6 border border-blue-100/50 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Profit Growth Trajectory</h3>
          <p className="text-sm text-gray-600">Monthly Performance (₹ Crores)</p>
        </div>
        <div className="flex gap-3 text-sm bg-white/80 rounded-lg px-3 py-1 border">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
            <span className="text-xs">Post AI</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full"></div>
            <span className="text-xs">Pre AI</span>
          </div>
        </div>
      </div>

      <div className="relative">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-xs text-gray-500 py-4 font-medium">
          <span>₹100Cr</span>
          <span>₹75Cr</span>
          <span>₹50Cr</span>
          <span>₹25Cr</span>
          <span>₹0Cr</span>
        </div>

        <div className="ml-12">
          <div className="flex items-end justify-between h-48 relative">
            {/* Grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between">
              {[0, 1, 2, 3, 4].map(i => (
                <div key={i} className="border-t border-gray-200/60"></div>
              ))}
            </div>
            
            {/* Area Chart */}
            <div className="absolute inset-0 ml-12 flex items-end">
              {/* Post-AI Area */}
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="postAIGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <path
                  d={`M 0,100 ${data.map((d, i) => `L ${(i / (data.length - 1)) * 100},${100 - (d.profit / maxProfit) * 100}`).join(' ')} L 100,100 Z`}
                  fill="url(#postAIGradient)"
                />
                <path
                  d={`M 0,100 ${data.map((d, i) => `L ${(i / (data.length - 1)) * 100},${100 - (d.profit / maxProfit) * 100}`).join(' ')}`}
                  stroke="#3B82F6"
                  strokeWidth="2"
                  fill="none"
                  className="drop-shadow-sm"
                />
              </svg>
            </div>

            {/* Data Points and Interactive Elements */}
            {data.map((item, index) => (
              <div 
                key={index} 
                className="flex flex-col items-center flex-1 group relative z-10"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div 
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index 
                      ? 'bg-blue-600 scale-150 ring-4 ring-blue-200' 
                      : 'bg-blue-500'
                  }`}
                  style={{ 
                    marginBottom: `${(item.profit / maxProfit) * 100}%` 
                  }}
                />
                
                <div className={`text-xs mt-2 transition-all duration-200 font-medium ${
                  activeIndex === index ? 'text-blue-700 scale-110' : 'text-gray-600'
                }`}>
                  {item.month}
                </div>

                {/* Enhanced Tooltip */}
                {activeIndex === index && (
                  <div className="absolute -top-28 left-1/2 transform -translate-x-1/2 bg-gradient-to-br from-gray-900 to-blue-900 text-white p-4 rounded-xl shadow-2xl z-30 min-w-40 border border-blue-500/20">
                    <div className="text-sm font-bold mb-2 text-center">{item.month} 2024</div>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between items-center gap-4">
                        <span className="text-blue-200">AI Powered:</span>
                        <span className="font-bold text-white">₹{item.profit}Cr</span>
                      </div>
                      <div className="flex justify-between items-center gap-4">
                        <span className="text-gray-400">Traditional:</span>
                        <span className="font-medium text-gray-300">₹{item.preAI}Cr</span>
                      </div>
                      <div className="border-t border-blue-700/50 my-2 pt-2">
                        <div className="flex justify-between items-center gap-4 text-green-300">
                          <span>Net Gain:</span>
                          <span className="font-bold">+{item.profit - item.preAI}Cr</span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-3 h-3 bg-gradient-to-br from-gray-900 to-blue-900 rotate-45 border-r border-b border-blue-500/20"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Metric Cards with Progress Bars
function MetricCard({ title, value, change, description, icon: Icon, color }) {
  return (
    <Card className={`bg-gradient-to-br from-${color}-50/80 to-white border-${color}-200/60 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mt-4 mb-4">
          <div className={`p-2 bg-${color}-100 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
            <Icon className={`w-5 h-5 text-${color}-600`} />
          </div>
          <div className={`flex items-center bg-${color}-100 text-${color}-700 px-3 py-1 rounded-full text-sm font-medium`}>
            {change > 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
            {change > 0 ? '+' : ''}{change}%
          </div>
        </div>
        <div>
          <div className="text-2xl font-bold text-gray-900">{value}</div>
          <div className="text-sm text-gray-600 mt-1 font-medium">{title}</div>
          <div className="text-xs text-gray-500 mt-2">{description}</div>
        </div>
        {/* Progress Bar */}
        <div className="mt-4 bg-gray-200 rounded-full h-2">
          <div 
            className={`bg-gradient-to-r from-${color}-500 to-${color}-600 h-2 rounded-full transition-all duration-1000 ease-out`}
            style={{ width: `${Math.min(change + 70, 100)}%` }}
          />
        </div>
      </CardContent>
    </Card>
  );
}

// Performance Gauge Component
function PerformanceGauge({ title, percentage, color }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 group">
      <div className="flex items-center gap-3">
        <div className={`p-2 bg-${color}-50 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
          <Activity className={`w-4 h-4 text-${color}-600`} />
        </div>
        <div>
          <div className="font-semibold text-gray-900">{title}</div>
          <div className="text-sm text-gray-600">Performance metric</div>
        </div>
      </div>
      <div className="text-right">
        <div className={`text-lg font-bold text-${color}-600`}>+{percentage}%</div>
        <div className="text-xs text-gray-500">improvement</div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50/30 space-y-8 p-6">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-8 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        
        <div className="relative max-w-4xl z-10">
          {/* <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 text-sm mb-6 backdrop-blur-sm">
            <Zap className="w-4 h-4 text-yellow-300" />
            <span>AI-Powered Supply Chain Transformation</span>
          </div> */}
          <h1 className="text-5xl font-bold tracking-tight leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">SAIL</span> Profit Boost with AI-Driven Supply Chain
          </h1>
          <p className="mt-6 text-xl text-blue-100 max-w-2xl leading-relaxed">
            Revolutionizing steel manufacturing with our cutting-edge AI digital twin platform, delivering unprecedented efficiency and sustainable growth.
          </p>
          <div className="mt-8 flex gap-4">
            <Button variant="outline" className="bg-white text-blue-700 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg group">
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Live Demo
            </Button>
            <Button 
              variant="outline" 
              className="border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white hover:text-blue-700 transition-all duration-300 backdrop-blur-sm group"
            >
              <BarChart3 className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Case Study
            </Button>
          </div>
        </div>
      </section>

      {/* Enhanced Key Metrics */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard 
            title="Net Profit Uplift"
            value="₹40 Cr"
            change={28}
            description="Annualized post-adoption"
            icon={TrendingUp}
            color="green"
          />
          <MetricCard 
            title="Supply Chain Savings"
            value="₹13 Cr"
            change={-16}
            description="Logistics & operational costs"
            icon={ArrowDown}
            color="blue"
          />
          <MetricCard 
            title="On-Time Delivery"
            value="98.5%"
            change={6.4}
            description="Customer satisfaction rate"
            icon={Clock}
            color="amber"
          />
          <MetricCard 
            title="Decision Speed"
            value="Real-time"
            change={45}
            description="AI-powered insights"
            icon={Zap}
            color="purple"
          />
        </section>

      {/* Enhanced Chart Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-xl border-0 bg-gradient-to-br from-white to-blue-50/30 rounded-2xl overflow-hidden">
          <CardHeader className="pb-4 border-b border-blue-100/50">
            <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                Profit Growth Analytics
                <div className="text-sm font-normal text-gray-600 mt-1">Real-time performance monitoring</div>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ModernAreaChart />
          </CardContent>
        </Card>

        {/* Enhanced Quick Stats */}
        <Card className="shadow-xl border-0 bg-gradient-to-br from-white to-purple-50/30 rounded-2xl overflow-hidden">
          <CardHeader className="pb-4 border-b border-purple-100/50">
            <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                Performance KPIs
                <div className="text-sm font-normal text-gray-600 mt-1">Key success metrics</div>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <PerformanceGauge title="Inventory Turns" percentage={32} color="blue" />
            <PerformanceGauge title="Carbon Reduction" percentage={18} color="green" />
            <PerformanceGauge title="Asset Utilization" percentage={24} color="amber" />
            <PerformanceGauge title="Risk Mitigation" percentage={65} color="purple" />
          </CardContent>
        </Card>
      </section>

      {/* Enhanced How it Works */}
      <section>
        <Card className="shadow-xl border-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden">
          <CardHeader className="text-center pb-8 pt-8 bg-gradient-to-r from-gray-50 to-blue-50/50">
            <CardTitle className="text-3xl font-bold text-gray-900">
              The AI Transformation Journey
            </CardTitle>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              From traditional operations to AI-powered excellence - see how we revolutionized SAIL's supply chain
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-gradient-to-br from-blue-50/80 to-white rounded-2xl border border-blue-100/50 shadow-sm hover:shadow-lg transition-all duration-300 group hover:scale-[1.02]">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div className="font-bold text-blue-800 text-xl mb-4">1. Digital Twin Creation</div>
                <div className="text-gray-700 leading-relaxed">
                  Real-time mirroring of SAIL's entire supply chain ecosystem with IoT sensors and ERP integration, creating a living digital replica for precise simulation.
                </div>
              </div>
              
              <div className="text-center p-8 bg-gradient-to-br from-green-50/80 to-white rounded-2xl border border-green-100/50 shadow-sm hover:shadow-lg transition-all duration-300 group hover:scale-[1.02]">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <div className="font-bold text-green-800 text-xl mb-4">2. AI Optimization Engine</div>
                <div className="text-gray-700 leading-relaxed">
                  Advanced machine learning and deep reinforcement learning predict disruptions, optimize routes, and automate decision-making across the entire supply chain.
                </div>
              </div>
              
              <div className="text-center p-8 bg-gradient-to-br from-purple-50/80 to-white rounded-2xl border border-purple-100/50 shadow-sm hover:shadow-lg transition-all duration-300 group hover:scale-[1.02]">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div className="font-bold text-purple-800 text-xl mb-4">3. Measurable Impact</div>
                <div className="text-gray-700 leading-relaxed">
                  Continuous monitoring and optimization deliver tangible ROI through reduced costs, improved delivery times, and enhanced operational efficiency with real-time analytics.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Enhanced CTA Section */}
      <section className="text-center bg-gradient-to-r from-blue-600/90 to-indigo-700/90 rounded-3xl p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full translate-x-24 translate-y-24"></div>
        
        <div className="relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Supply Chain?
          </h2>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Join SAIL and other industry leaders in leveraging cutting-edge AI for unprecedented supply chain efficiency and profitability growth.
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="outline" className="bg-white text-blue-700 font-bold px-10 py-4 rounded-xl hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg text-lg">
              Schedule Live Demo
            </Button>
            <Button variant="outline" className="border-white text-white font-bold px-10 py-4 rounded-xl hover:bg-white hover:text-blue-700 transition-all duration-300 backdrop-blur-sm text-lg">
              Contact Our Experts
            </Button>
          </div>
          <div className="mt-6 text-blue-200 text-sm">
            Get your personalized ROI analysis in 24 hours
          </div>
        </div>
      </section>
    </div>
  )
}