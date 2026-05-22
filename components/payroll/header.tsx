'use client'

import { useTheme } from 'next-themes'
import { Sun, Moon, Bell, PanelLeftClose, PanelLeft, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import type { PageKey } from './sidebar'

const PAGE_TITLES: Record<PageKey, { title: string; description: string }> = {
  dashboard: { title: 'Dashboard Overview', description: 'May 2025 Payroll Period' },
  employees: { title: 'Employee Directory', description: 'Manage employee profiles and records' },
  timecards: { title: 'Timecards & Attendance', description: 'Track daily attendance and overtime' },
  payroll: { title: 'Payroll Processing', description: 'Compute and approve employee payroll' },
  reports: { title: 'Statutory Reports', description: 'BIR, SSS, PhilHealth & Pag-IBIG compliance' },
  settings: { title: 'Settings', description: 'Configure system preferences and company details' },
}

interface HeaderProps {
  currentPage: PageKey
  sidebarCollapsed: boolean
  onToggleSidebar: () => void
}

export function Header({ currentPage, sidebarCollapsed, onToggleSidebar }: HeaderProps) {
  const { theme, setTheme } = useTheme()
  const { title, description } = PAGE_TITLES[currentPage]

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 px-6 py-3.5 border-b border-border bg-background/95 backdrop-blur">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onToggleSidebar} className="h-8 w-8">
          {sidebarCollapsed ? <PanelLeft className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </Button>
        <div>
          <h1 className="text-sm font-semibold text-foreground leading-tight">{title}</h1>
          <p className="text-xs text-muted-foreground leading-tight">{description}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            placeholder="Search employees..."
            className="pl-8 h-8 w-48 text-xs bg-secondary border-0"
          />
        </div>

        <Button variant="ghost" size="icon" className="h-8 w-8 relative">
          <Bell className="w-4 h-4" />
          <Badge className="absolute -top-0.5 -right-0.5 w-4 h-4 p-0 flex items-center justify-center text-[9px] bg-destructive text-destructive-foreground border-0">
            3
          </Badge>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label="Toggle theme"
        >
          <Sun className="w-4 h-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute w-4 h-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>
      </div>
    </header>
  )
}
