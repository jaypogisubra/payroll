'use client'

import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Users,
  Clock,
  Banknote,
  FileBarChart2,
  Settings,
  ChevronRight,
  Building2,
} from 'lucide-react'

export type PageKey = 'dashboard' | 'employees' | 'timecards' | 'payroll' | 'reports' | 'settings'

interface NavItem {
  key: PageKey
  label: string
  icon: React.ElementType
  badge?: string
}

const NAV_ITEMS: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'employees', label: 'Employee Directory', icon: Users },
  { key: 'timecards', label: 'Timecards / Attendance', icon: Clock },
  { key: 'payroll', label: 'Payroll Processing', icon: Banknote, badge: '3' },
  { key: 'reports', label: 'Statutory Reports', icon: FileBarChart2 },
  { key: 'settings', label: 'Settings', icon: Settings },
]

interface SidebarProps {
  currentPage: PageKey
  onNavigate: (page: PageKey) => void
  collapsed?: boolean
}

export function Sidebar({ currentPage, onNavigate, collapsed = false }: SidebarProps) {
  return (
    <aside
      className={cn(
        'flex flex-col h-screen sticky top-0 bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border">
        <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary shrink-0">
          <Building2 className="w-4 h-4 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div>
            <p className="text-sm font-semibold text-sidebar-foreground leading-tight">PayrollPH</p>
            <p className="text-[10px] text-sidebar-muted-foreground leading-tight">Enterprise Edition</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {!collapsed && (
          <p className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-muted-foreground px-2 pb-2">
            Main Menu
          </p>
        )}
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.key
          return (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={cn(
                'w-full flex items-center gap-3 px-2 py-2.5 rounded-md text-sm font-medium transition-all duration-150 group relative',
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left leading-tight">{item.label}</span>
                  {item.badge && (
                    <span className={cn(
                      'text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none',
                      isActive ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-primary text-primary-foreground'
                    )}>
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3 h-3 opacity-50" />}
                </>
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-sidebar-border">
        <div className={cn('flex items-center gap-3', collapsed && 'justify-center')}>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0">
            AD
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-medium text-sidebar-foreground truncate">Admin User</p>
              <p className="text-[10px] text-sidebar-muted-foreground truncate">admin@company.ph</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
