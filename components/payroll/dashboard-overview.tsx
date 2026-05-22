'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  TrendingUp,
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  Banknote,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { EMPLOYEES, ATTENDANCE_DATA } from '@/lib/payroll-data'
import { computePayroll, formatPHP } from '@/lib/payroll-calculations'

const DEPT_COLORS = ['#3b5cde', '#22c98e', '#e89c27', '#e05252', '#8b5cf6']

export function DashboardOverview() {
  const payrollRecords = useMemo(() => {
    return EMPLOYEES.map(emp => {
      const attendance = ATTENDANCE_DATA.filter(a => a.employeeId === emp.id)
      return computePayroll(emp, attendance)
    })
  }, [])

  const totalGross = payrollRecords.reduce((s, r) => s + r.grossPay, 0)
  const totalNet = payrollRecords.reduce((s, r) => s + r.netPay, 0)
  const totalTax = payrollRecords.reduce((s, r) => s + r.withholdingTax, 0)
  const totalSSS = payrollRecords.reduce((s, r) => s + r.sssEmployee + r.sssEmployer, 0)

  const monthlyTrend = [
    { month: 'Jan', gross: 2180000, net: 1740000 },
    { month: 'Feb', gross: 2240000, net: 1790000 },
    { month: 'Mar', gross: 2190000, net: 1750000 },
    { month: 'Apr', gross: 2310000, net: 1845000 },
    { month: 'May', gross: totalGross * 2.4, net: totalNet * 2.4 },
  ]

  const deptPayroll = useMemo(() => {
    const depts = ['Engineering', 'Finance', 'HR', 'Operations', 'Sales', 'Marketing']
    return depts.map(dept => {
      const employees = EMPLOYEES.filter(e => e.department === dept)
      const records = employees.map(emp => {
        const att = ATTENDANCE_DATA.filter(a => a.employeeId === emp.id)
        return computePayroll(emp, att)
      })
      return {
        dept,
        gross: records.reduce((s, r) => s + r.grossPay, 0),
        net: records.reduce((s, r) => s + r.netPay, 0),
      }
    })
  }, [])

  const deductionBreakdown = [
    { name: 'Withholding Tax', value: totalTax, color: '#3b5cde' },
    { name: 'SSS', value: totalSSS, color: '#22c98e' },
    { name: 'PhilHealth', value: payrollRecords.reduce((s, r) => s + r.philhealthEmployee, 0), color: '#e89c27' },
    { name: 'Pag-IBIG', value: payrollRecords.reduce((s, r) => s + r.pagibigEmployee, 0), color: '#e05252' },
  ]

  const pendingApprovals = payrollRecords.filter(r => r.status === 'Pending').length
  const processingProgress = 62

  return (
    <div className="space-y-6 p-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          title="Total Gross Payroll"
          value={formatPHP(totalGross)}
          sub="For May 1–15, 2025"
          icon={<TrendingUp className="w-4 h-4" />}
          trend="+4.2%"
          trendUp
          color="primary"
        />
        <MetricCard
          title="Total Net Payout"
          value={formatPHP(totalNet)}
          sub={`After all deductions`}
          icon={<Banknote className="w-4 h-4" />}
          trend="+3.8%"
          trendUp
          color="success"
        />
        <MetricCard
          title="Pending Approvals"
          value={String(pendingApprovals)}
          sub={`of ${EMPLOYEES.length} employees`}
          icon={<AlertCircle className="w-4 h-4" />}
          trend="Action required"
          trendUp={false}
          color="warning"
        />
        <MetricCard
          title="Active Employees"
          value={String(EMPLOYEES.length)}
          sub="3 departments with OT"
          icon={<Users className="w-4 h-4" />}
          trend="+1 this period"
          trendUp
          color="accent"
        />
      </div>

      {/* Processing Progress */}
      <Card className="border-border">
        <CardContent className="pt-5 pb-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold">Payroll Processing Progress</span>
              <Badge variant="outline" className="text-xs">May 1–15, 2025</Badge>
            </div>
            <span className="text-sm font-bold text-primary">{processingProgress}%</span>
          </div>
          <Progress value={processingProgress} className="h-2" />
          <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-success" /> Attendance Verified</span>
            <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-success" /> Gross Pay Computed</span>
            <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-success" /> Deductions Applied</span>
            <span className="flex items-center gap-1 opacity-40"><Clock className="w-3 h-3" /> Manager Approval</span>
            <span className="flex items-center gap-1 opacity-40"><Clock className="w-3 h-3" /> Bank File Released</span>
          </div>
        </CardContent>
      </Card>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Monthly Trend */}
        <Card className="xl:col-span-2 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Monthly Payroll Trend</CardTitle>
            <p className="text-xs text-muted-foreground">Gross vs Net Payout (₱)</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={monthlyTrend} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" strokeOpacity={0.5} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--color-muted-foreground)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'var(--color-muted-foreground)' }} axisLine={false} tickLine={false} tickFormatter={v => `₱${(v / 1000000).toFixed(1)}M`} />
                <Tooltip formatter={(v: number) => formatPHP(v)} labelStyle={{ color: 'var(--color-foreground)', fontSize: 12 }} contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 12 }} />
                <Line type="monotone" dataKey="gross" stroke="var(--color-primary)" strokeWidth={2} dot={{ fill: 'var(--color-primary)', r: 3 }} name="Gross Pay" />
                <Line type="monotone" dataKey="net" stroke="var(--color-success)" strokeWidth={2} dot={{ fill: 'var(--color-success)', r: 3 }} name="Net Pay" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Deduction Breakdown */}
        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Deduction Breakdown</CardTitle>
            <p className="text-xs text-muted-foreground">Employee contributions</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={120}>
              <PieChart>
                <Pie data={deductionBreakdown} cx="50%" cy="50%" innerRadius={35} outerRadius={55} paddingAngle={3} dataKey="value">
                  {deductionBreakdown.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => formatPHP(v)} contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {deductionBreakdown.map((d, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                    <span className="text-muted-foreground">{d.name}</span>
                  </div>
                  <span className="font-medium tabular-nums">{formatPHP(d.value)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Department Payroll */}
      <Card className="border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Payroll by Department</CardTitle>
          <p className="text-xs text-muted-foreground">Gross pay per department this period</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={deptPayroll} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" strokeOpacity={0.5} />
              <XAxis dataKey="dept" tick={{ fontSize: 11, fill: 'var(--color-muted-foreground)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--color-muted-foreground)' }} axisLine={false} tickLine={false} tickFormatter={v => `₱${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(v: number) => formatPHP(v)} contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="gross" name="Gross Pay" radius={[4, 4, 0, 0]}>
                {deptPayroll.map((_, i) => <Cell key={i} fill={DEPT_COLORS[i % DEPT_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}

interface MetricCardProps {
  title: string
  value: string
  sub: string
  icon: React.ReactNode
  trend: string
  trendUp: boolean
  color: 'primary' | 'success' | 'warning' | 'accent'
}

function MetricCard({ title, value, sub, icon, trend, trendUp, color }: MetricCardProps) {
  const colorMap = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning-foreground',
    accent: 'bg-accent/10 text-accent',
  }
  return (
    <Card className="border-border">
      <CardContent className="pt-5 pb-5">
        <div className="flex items-start justify-between mb-3">
          <div className={`p-2 rounded-md ${colorMap[color]}`}>
            {icon}
          </div>
          <span className={`flex items-center gap-1 text-xs font-medium ${trendUp ? 'text-success' : 'text-warning-foreground'}`}>
            {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {trend}
          </span>
        </div>
        <p className="text-xl font-bold text-foreground tabular-nums leading-tight">{value}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{title}</p>
        <p className="text-[10px] text-muted-foreground/70 mt-0.5">{sub}</p>
      </CardContent>
    </Card>
  )
}
