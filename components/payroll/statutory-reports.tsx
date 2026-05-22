'use client'

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Spinner } from '@/components/ui/spinner'
import { Download, FileText, CheckCircle2, AlertCircle, Building2, ShieldCheck, Heart, Home } from 'lucide-react'
import { EMPLOYEES, ATTENDANCE_DATA } from '@/lib/payroll-data'
import { computePayroll, computeSSS, computePhilHealth, computePagIBIG, computeWithholdingTax, formatPHP } from '@/lib/payroll-calculations'

export function StatutoryReports() {
  const [downloading, setDownloading] = useState<string | null>(null)

  const allRecords = useMemo(() => {
    return EMPLOYEES.map(emp => {
      const attendance = ATTENDANCE_DATA.filter(a => a.employeeId === emp.id)
      return { emp, rec: computePayroll(emp, attendance) }
    })
  }, [])

  const totalSSS = allRecords.reduce((s, { rec }) => ({
    employee: s.employee + rec.sssEmployee,
    employer: s.employer + rec.sssEmployer,
  }), { employee: 0, employer: 0 })

  const totalPhilHealth = allRecords.reduce((s, { rec }) => ({
    employee: s.employee + rec.philhealthEmployee,
    employer: s.employer + rec.philhealthEmployer,
  }), { employee: 0, employer: 0 })

  const totalPagIBIG = allRecords.reduce((s, { rec }) => ({
    employee: s.employee + rec.pagibigEmployee,
    employer: s.employer + rec.pagibigEmployer,
  }), { employee: 0, employer: 0 })

  const totalTax = allRecords.reduce((s, { rec }) => s + rec.withholdingTax, 0)

  const handleDownload = async (type: string) => {
    setDownloading(type)
    await new Promise(r => setTimeout(r, 1600))
    setDownloading(null)
  }

  const complianceItems = [
    { label: 'SSS R3 Form (Monthly Remittance)', status: 'Ready', agency: 'SSS', icon: <ShieldCheck className="w-4 h-4" />, color: 'text-success', amount: totalSSS.employee + totalSSS.employer },
    { label: 'PhilHealth RF-1 Form', status: 'Ready', agency: 'PhilHealth', icon: <Heart className="w-4 h-4" />, color: 'text-destructive', amount: totalPhilHealth.employee + totalPhilHealth.employer },
    { label: 'Pag-IBIG MCRF (Monthly Contribution)', status: 'Ready', agency: 'Pag-IBIG', icon: <Home className="w-4 h-4" />, color: 'text-accent', amount: totalPagIBIG.employee + totalPagIBIG.employer },
    { label: 'BIR Form 1601-C (Monthly Withholding)', status: 'Pending', agency: 'BIR', icon: <FileText className="w-4 h-4" />, color: 'text-warning-foreground', amount: totalTax },
    { label: 'BIR Form 2316 (Year-end Certificate)', status: 'N/A', agency: 'BIR', icon: <FileText className="w-4 h-4" />, color: 'text-muted-foreground', amount: null },
    { label: 'BIR Form 1604-C (Annual Alpha List)', status: 'N/A', agency: 'BIR', icon: <FileText className="w-4 h-4" />, color: 'text-muted-foreground', amount: null },
  ]

  return (
    <div className="p-6 space-y-5">
      {/* Agency Totals */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <AgencyCard
          icon={<ShieldCheck className="w-4 h-4 text-success" />}
          label="SSS Total"
          employee={totalSSS.employee}
          employer={totalSSS.employer}
          color="bg-success/10"
        />
        <AgencyCard
          icon={<Heart className="w-4 h-4 text-destructive" />}
          label="PhilHealth Total"
          employee={totalPhilHealth.employee}
          employer={totalPhilHealth.employer}
          color="bg-destructive/10"
        />
        <AgencyCard
          icon={<Home className="w-4 h-4 text-accent" />}
          label="Pag-IBIG Total"
          employee={totalPagIBIG.employee}
          employer={totalPagIBIG.employer}
          color="bg-accent/10"
        />
        <Card className="border-border">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 rounded-md bg-warning/10"><Building2 className="w-4 h-4 text-warning-foreground" /></div>
              <span className="text-xs text-muted-foreground">BIR Tax Total</span>
            </div>
            <p className="text-lg font-bold text-foreground tabular-nums">{formatPHP(totalTax)}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">Employee withholding tax</p>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Forms */}
      <Card className="border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold">Compliance Forms — May 2025</CardTitle>
            <Badge variant="outline" className="text-xs bg-success/10 text-success border-success/20">
              <CheckCircle2 className="w-3 h-3 mr-1" /> 3 of 4 Ready
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-xs pl-6">Form / Report</TableHead>
                <TableHead className="text-xs">Agency</TableHead>
                <TableHead className="text-xs text-right">Total Amount</TableHead>
                <TableHead className="text-xs text-center">Status</TableHead>
                <TableHead className="text-xs text-center">Due Date</TableHead>
                <TableHead className="text-xs pr-6 text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {complianceItems.map((item, i) => (
                <TableRow key={i} className="border-border hover:bg-muted/30">
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-2">
                      <div className={`${item.color}`}>{item.icon}</div>
                      <span className="text-xs font-medium">{item.label}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs text-muted-foreground">{item.agency}</span>
                  </TableCell>
                  <TableCell className="text-xs text-right tabular-nums font-medium">
                    {item.amount !== null ? formatPHP(item.amount) : <span className="text-muted-foreground">—</span>}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline" className={`text-[10px] ${
                      item.status === 'Ready' ? 'bg-success/10 text-success border-success/20' :
                      item.status === 'Pending' ? 'bg-warning/10 text-warning-foreground border-warning/20' :
                      'bg-muted text-muted-foreground border-border'
                    }`}>
                      {item.status === 'Ready' && <CheckCircle2 className="w-2.5 h-2.5 mr-1" />}
                      {item.status === 'Pending' && <AlertCircle className="w-2.5 h-2.5 mr-1" />}
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-center text-muted-foreground">
                    {item.status === 'N/A' ? '—' : 'Jun 15, 2025'}
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs gap-1.5"
                      disabled={item.status === 'N/A' || downloading === item.label}
                      onClick={() => handleDownload(item.label)}
                    >
                      {downloading === item.label ? <Spinner className="w-3 h-3" /> : <Download className="w-3 h-3" />}
                      Export
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Detailed Breakdown Tabs */}
      <Card className="border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">Per-Employee Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Tabs defaultValue="sss">
            <div className="px-4 pb-3 border-b border-border">
              <TabsList className="h-8">
                <TabsTrigger value="sss" className="text-xs h-6">SSS</TabsTrigger>
                <TabsTrigger value="philhealth" className="text-xs h-6">PhilHealth</TabsTrigger>
                <TabsTrigger value="pagibig" className="text-xs h-6">Pag-IBIG</TabsTrigger>
                <TabsTrigger value="tax" className="text-xs h-6">BIR Tax</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="sss" className="mt-0">
              <SSSTable records={allRecords} />
            </TabsContent>
            <TabsContent value="philhealth" className="mt-0">
              <PhilHealthTable records={allRecords} />
            </TabsContent>
            <TabsContent value="pagibig" className="mt-0">
              <PagIBIGTable records={allRecords} />
            </TabsContent>
            <TabsContent value="tax" className="mt-0">
              <TaxTable records={allRecords} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

function AgencyCard({ icon, label, employee, employer, color }: { icon: React.ReactNode; label: string; employee: number; employer: number; color: string }) {
  return (
    <Card className="border-border">
      <CardContent className="pt-4 pb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className={`p-1.5 rounded-md ${color}`}>{icon}</div>
          <span className="text-xs text-muted-foreground">{label}</span>
        </div>
        <p className="text-lg font-bold text-foreground tabular-nums">{formatPHP(employee + employer)}</p>
        <div className="flex items-center gap-3 mt-1.5 text-[10px] text-muted-foreground">
          <span>EE: {formatPHP(employee)}</span>
          <span>ER: {formatPHP(employer)}</span>
        </div>
      </CardContent>
    </Card>
  )
}

function SSSTable({ records }: { records: { emp: (typeof EMPLOYEES)[0]; rec: ReturnType<typeof computePayroll> }[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border hover:bg-transparent">
          <TableHead className="text-xs pl-6">Employee</TableHead>
          <TableHead className="text-xs text-right">Monthly Basic</TableHead>
          <TableHead className="text-xs text-right">MSC</TableHead>
          <TableHead className="text-xs text-right">Employee (5%)</TableHead>
          <TableHead className="text-xs text-right">Employer (10%)</TableHead>
          <TableHead className="text-xs text-right pr-6">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {records.map(({ emp, rec }) => {
          const sss = computeSSS(emp.monthlyBasic)
          return (
            <TableRow key={emp.id} className="border-border hover:bg-muted/30">
              <TableCell className="pl-6 text-xs font-medium">{emp.name}</TableCell>
              <TableCell className="text-xs text-right tabular-nums text-muted-foreground">{formatPHP(emp.monthlyBasic)}</TableCell>
              <TableCell className="text-xs text-right tabular-nums">{formatPHP(sss.msc)}</TableCell>
              <TableCell className="text-xs text-right tabular-nums">{formatPHP(rec.sssEmployee)}</TableCell>
              <TableCell className="text-xs text-right tabular-nums">{formatPHP(rec.sssEmployer)}</TableCell>
              <TableCell className="text-xs text-right tabular-nums font-semibold pr-6">{formatPHP(rec.sssEmployee + rec.sssEmployer)}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

function PhilHealthTable({ records }: { records: { emp: (typeof EMPLOYEES)[0]; rec: ReturnType<typeof computePayroll> }[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border hover:bg-transparent">
          <TableHead className="text-xs pl-6">Employee</TableHead>
          <TableHead className="text-xs text-right">Monthly Basic</TableHead>
          <TableHead className="text-xs text-right">Rate (5%)</TableHead>
          <TableHead className="text-xs text-right">Employee (2.5%)</TableHead>
          <TableHead className="text-xs text-right pr-6">Employer (2.5%)</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {records.map(({ emp, rec }) => (
          <TableRow key={emp.id} className="border-border hover:bg-muted/30">
            <TableCell className="pl-6 text-xs font-medium">{emp.name}</TableCell>
            <TableCell className="text-xs text-right tabular-nums text-muted-foreground">{formatPHP(Math.min(emp.monthlyBasic, 100000))}</TableCell>
            <TableCell className="text-xs text-right tabular-nums">{formatPHP(rec.philhealthEmployee + rec.philhealthEmployer)}</TableCell>
            <TableCell className="text-xs text-right tabular-nums">{formatPHP(rec.philhealthEmployee)}</TableCell>
            <TableCell className="text-xs text-right tabular-nums pr-6">{formatPHP(rec.philhealthEmployer)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function PagIBIGTable({ records }: { records: { emp: (typeof EMPLOYEES)[0]; rec: ReturnType<typeof computePayroll> }[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border hover:bg-transparent">
          <TableHead className="text-xs pl-6">Employee</TableHead>
          <TableHead className="text-xs text-right">Salary Basis</TableHead>
          <TableHead className="text-xs text-right">Employee (2%)</TableHead>
          <TableHead className="text-xs text-right pr-6">Employer (2%)</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {records.map(({ emp, rec }) => (
          <TableRow key={emp.id} className="border-border hover:bg-muted/30">
            <TableCell className="pl-6 text-xs font-medium">{emp.name}</TableCell>
            <TableCell className="text-xs text-right tabular-nums text-muted-foreground">{formatPHP(Math.min(emp.monthlyBasic, 10000))}</TableCell>
            <TableCell className="text-xs text-right tabular-nums">{formatPHP(rec.pagibigEmployee)}</TableCell>
            <TableCell className="text-xs text-right tabular-nums pr-6">{formatPHP(rec.pagibigEmployer)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function TaxTable({ records }: { records: { emp: (typeof EMPLOYEES)[0]; rec: ReturnType<typeof computePayroll> }[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border hover:bg-transparent">
          <TableHead className="text-xs pl-6">Employee</TableHead>
          <TableHead className="text-xs text-right">Gross Pay</TableHead>
          <TableHead className="text-xs text-right">Non-Taxable</TableHead>
          <TableHead className="text-xs text-right">Taxable Income</TableHead>
          <TableHead className="text-xs text-right pr-6">Withholding Tax</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {records.map(({ emp, rec }) => {
          const nonTaxable = rec.sssEmployee + rec.philhealthEmployee + rec.pagibigEmployee
          const taxable = rec.grossPay - nonTaxable
          return (
            <TableRow key={emp.id} className="border-border hover:bg-muted/30">
              <TableCell className="pl-6 text-xs font-medium">{emp.name}</TableCell>
              <TableCell className="text-xs text-right tabular-nums">{formatPHP(rec.grossPay)}</TableCell>
              <TableCell className="text-xs text-right tabular-nums text-muted-foreground">({formatPHP(nonTaxable)})</TableCell>
              <TableCell className="text-xs text-right tabular-nums">{formatPHP(taxable)}</TableCell>
              <TableCell className="text-xs text-right tabular-nums font-semibold pr-6">{formatPHP(rec.withholdingTax)}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
