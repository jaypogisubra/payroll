'use client'

import { useState } from 'react'
import { Sidebar, type PageKey } from '@/components/payroll/sidebar'
import { Header } from '@/components/payroll/header'
import { DashboardOverview } from '@/components/payroll/dashboard-overview'
import { EmployeeDirectory } from '@/components/payroll/employee-directory'
import { TimecardsPage } from '@/components/payroll/timecards'
import { PayrollProcessing } from '@/components/payroll/payroll-processing'
import { StatutoryReports } from '@/components/payroll/statutory-reports'
import { SettingsPage } from '@/components/payroll/settings-page'

export default function Page() {
  const [currentPage, setCurrentPage] = useState<PageKey>('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <DashboardOverview />
      case 'employees': return <EmployeeDirectory />
      case 'timecards': return <TimecardsPage />
      case 'payroll': return <PayrollProcessing />
      case 'reports': return <StatutoryReports />
      case 'settings': return <SettingsPage />
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        collapsed={sidebarCollapsed}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          currentPage={currentPage}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed(p => !p)}
        />
        <main className="flex-1 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}
