import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { 
  LayoutDashboard,
  Monitor,
  PlaySquare,
  Lightbulb,
  AlertTriangle,
  Settings,
  BarChart3,
  Database,
  GitBranch
} from "lucide-react"

// Utility function to combine classnames
function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

// Simple hamburger menu icon
function MenuIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

const nav = [
  { href: "/home", label: "HomePage", icon: LayoutDashboard },
  { href: "/monitoring", label: "Real-Time Monitoring", icon: Monitor },
  { href: "/simulation", label: "Scenario Simulation", icon: PlaySquare },
  { href: "/recommendations", label: "AI Recommendations", icon: Lightbulb },
  { href: "/alerts", label: "Disruptions & Alerts", icon: AlertTriangle },
  { href: "/overrides", label: "Manual Overrides", icon: Settings },
  { href: "/analytics", label: "Analytics & Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/models", label: "Model Management", icon: Database },
]

export default function AppShell({ children }) {
  const location = useLocation()
  const [open, setOpen] = useState(true)

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="flex">
        <aside
          className={cn(
            "hidden md:block w-64 shrink-0 border-r border-gray-200 bg-black backdrop-blur-sm fixed h-screen overflow-hidden",
            open ? "md:w-64" : "md:w-16",
          )}
          aria-label="Sidebar"
        >
          <div className="p-4">
            <div className="font-semibold text-lg text-white">LogiAI</div>
            <div className="text-gray-400 text-xs">Operations Suite</div>
          </div>
          <nav className="px-2 py-2">
            <ul className="space-y-1">
              {nav.map((item) => {
                const active = location.pathname === item.href
                const IconComponent = item.icon
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors group",
                        active 
                          ? "bg-blue-600 text-white" 
                          : "text-gray-300 hover:bg-gray-800 hover:text-white",
                      )}
                    >
                      <div className={cn(
                        "p-1 rounded-md transition-all",
                        active 
                          ? "bg-blue-500" 
                          : "group-hover:bg-white group-hover:text-black"
                      )}>
                        <IconComponent className="h-4 w-4 shrink-0" />
                      </div>
                      <span className={cn("transition-opacity", open ? "opacity-100" : "opacity-0")}>
                        {item.label}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </aside>

        {/* Main content area with left margin to account for fixed sidebar */}
        <div className={cn(
          "flex-1 min-h-screen transition-all",
          open ? "md:ml-64" : "md:ml-16"
        )}>
          <header className="sticky top-0 z-90 border-b border-gray-200 bg-white backdrop-blur">
            <div className="flex items-center justify-between px-4 py-3">
              <button
                className="md:hidden inline-flex items-center rounded-md border border-gray-300 px-2 py-1 text-sm"
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle navigation"
              >
                <MenuIcon className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="text-sm text-gray-600">Digital Twin</div>
                <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  <GitBranch className="h-3 w-3" />
                  Online
                </span>
              </div>
              <div className="text-sm text-gray-600">User: ops.manager@company.com</div>
            </div>
          </header>

          <main className="mx-auto max-w-[1200px] px-4 py-6">{children}</main>
        </div>
      </div>
    </div>
  )
}