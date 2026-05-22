'use client'

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Spinner } from '@/components/ui/spinner'
import {
  CheckCircle2,
  MoreHorizontal,
  FileText,
  Banknote,
  Send,
  Download,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Shield,
} from 'lucide-react'
import { EMPLOYEES, ATTENDANCE_DATA, PAYROLL_PERIODS, type PayrollRecord } from '@/lib/payroll-data'
import { computePayroll, formatPHP } from '@/lib/payroll-calculations'
import { PayslipDialog } from './payslip-dialog'
import type { Employee } from '@/lib/payroll-data'

const STATUS_STYLES: Record<string, string> = {
  Pending: 'bg-warning/10 text-warning-foreground border-warning/20',
  Approved: 'bg-success/10 text-success border-success/20',
  Processing: 'bg-primary/10 text-primary border-primary/20',
  Released: 'bg-muted text-muted-foreground border-border',
}

export function PayrollProcessing() {
  const [period, setPeriod] = useState(PAYROLL_PERIODS[0].value)
  const [payslipData, setPayslipData] = useState<{ emp: Employee; rec: PayrollRecord } | null>(null)
  const [approving, setApproving] = useState(false)
  const [approveDialogOpen, setApproveDialogOpen] = useState(false)
  const [exportLoading, setExportLoading] = useState(false)

  const [statuses, setStatuses] = useState<Record<string, PayrollRecord['status']>>(
    Object.fromEntries(EMPLOYEES.map(e => [e.id, 'Pending']))
  )

  const records = useMemo(() => {
    return EMPLOYEES.map(emp => {
      const attendance = ATTENDANCE_DATA.filter(a => a.employeeId === emp.id)
      const rec = computePayroll(emp, attendance)
      return { emp, rec: { ...rec, status: statuses[emp.id] } }
    })
  }, [statuses])

  const totalGross = records.reduce((s, r) => s + r.rec.grossPay, 0)
  const totalNet = records.reduce((s, r) => s + r.rec.netPay, 0)
  const totalDeductions = records.reduce((s, r) => s + r.rec.totalDeductions, 0)
  const pendingCount = Object.values(statuses).filter(s => s === 'Pending').length

  const handleApproveAll = () => {
    setApproveDialogOpen(true)
  }

  const confirmApproveAll = async () => {
    setApproveDialogOpen(false)
    setApproving(true)
    await new Promise(r => setTimeout(r, 2000))
    setStatuses(prev => Object.fromEntries(Object.keys(prev).map(k => [k, 'Approved'])))
    setApproving(false)
  }

  const handleExportBank = async () => {
    setExportLoading(true)
    await new Promise(r => setTimeout(r, 1800))
    setExportLoading(false)
    // Simulate download
    const csvRows = [
      ['Employee No', 'Employee Name', 'Bank Account', 'Net Pay'],
      ...records.map(({ emp, rec }) => [emp.employeeNo, emp.name, '1234-5678-9012', rec.netPay.toFixed(2)])
    ]
    const csv = csvRows.map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bank-file-may-2025.csv`
    a.click()
  }

  const handleApproveOne = (id: string) =>
    setStatuses(prev => ({ ...prev, [id]: 'Approved' }))

  return (
    <div className="p-6 space-y-5">
      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card className="border-border">
          <CardContent className="pt-4 pb-4 flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10"><TrendingUp className="w-4 h-4 text-primary" /></div>
            <div>
              <p className="text-[10px] text-muted-foreground">Total Gross</p>
              <p className="text-sm font-bold text-foreground tabular-nums">{formatPHP(totalGross)}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-4 pb-4 flex items-center gap-3">
            <div className="p-2 rounded-md bg-destructive/10"><TrendingDown className="w-4 h-4 text-destructive" /></div>
            <div>
              <p className="text-[10px] text-muted-foreground">Total Deductions</p>
              <p className="text-sm font-bold text-foreground tabular-nums">{formatPHP(totalDeductions)}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-4 pb-4 flex items-center gap-3">
            <div className="p-2 rounded-md bg-success/10"><Banknote className="w-4 h-4 text-success" /></div>
            <div>
              <p className="text-[10px] text-muted-foreground">Total Net Payout</p>
              <p className="text-sm font-bold text-success tabular-nums">{formatPHP(totalNet)}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Table */}
      <Card className="border-border">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <CardTitle className="text-sm font-semibold">Payroll Run</CardTitle>
              {pendingCount > 0 && (
                <Badge variant="outline" className="text-[10px] bg-warning/10 text-warning-foreground border-warning/20">
                  {pendingCount} Pending
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger className="h-8 w-44 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PAYROLL_PERIODS.map(p => (
                    <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="sm"
                className="h-8 text-xs gap-1.5"
                onClick={handleExportBank}
                disabled={exportLoading}
              >
                {exportLoading ? <Spinner className="w-3 h-3" /> : <Download className="w-3.5 h-3.5" />}
                Export Bank File
              </Button>

              <Button
                size="sm"
                className="h-8 text-xs gap-1.5"
                onClick={handleApproveAll}
                disabled={approving || pendingCount === 0}
              >
                {approving ? <Spinner className="w-3 h-3" /> : <Send className="w-3.5 h-3.5" />}
                {approving ? 'Approving...' : 'Approve Payroll'}
                <ChevronDown className="w-3 h-3" />
              </Button>
            </div>
          </div>

          {approving && (
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-muted-foreground">Processing payroll approval...</span>
                <span className="text-primary font-medium">Please wait</span>
              </div>
              <Progress value={undefined} className="h-1.5 animate-pulse" />
            </div>
          )}
        </CardHeader>

        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-xs pl-6">Employee</TableHead>
                <TableHead className="text-xs text-right">Base Pay</TableHead>
                <TableHead className="text-xs text-right">OT / NSD</TableHead>
                <TableHead className="text-xs text-right">Allowances</TableHead>
                <TableHead className="text-xs text-right">Gross Pay</TableHead>
                <TableHead className="text-xs text-right">SSS</TableHead>
                <TableHead className="text-xs text-right">PhilHealth</TableHead>
                <TableHead className="text-xs text-right">Pag-IBIG</TableHead>
                <TableHead className="text-xs text-right">Tax</TableHead>
                <TableHead className="text-xs text-right">Net Pay</TableHead>
                <TableHead className="text-xs text-center">Status</TableHead>
                <TableHead className="text-xs w-10 pr-4"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {records.map(({ emp, rec }) => (
                <TableRow key={emp.id} className="border-border hover:bg-muted/30">
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground shrink-0">
                        {emp.avatar}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-foreground">{emp.name}</p>
                        <p className="text-[10px] text-muted-foreground">{emp.department}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-right tabular-nums">{formatPHP(rec.basePay)}</TableCell>
                  <TableCell className="text-xs text-right tabular-nums text-primary">
                    {rec.overtimePay + rec.nsdPay > 0 ? formatPHP(rec.overtimePay + rec.nsdPay) : <span className="text-muted-foreground">—</span>}
                  </TableCell>
                  <TableCell className="text-xs text-right tabular-nums">{formatPHP(rec.allowances)}</TableCell>
                  <TableCell className="text-xs text-right tabular-nums font-semibold">{formatPHP(rec.grossPay)}</TableCell>
                  <TableCell className="text-xs text-right tabular-nums text-muted-foreground">{formatPHP(rec.sssEmployee)}</TableCell>
                  <TableCell className="text-xs text-right tabular-nums text-muted-foreground">{formatPHP(rec.philhealthEmployee)}</TableCell>
                  <TableCell className="text-xs text-right tabular-nums text-muted-foreground">{formatPHP(rec.pagibigEmployee)}</TableCell>
                  <TableCell className="text-xs text-right tabular-nums text-muted-foreground">{formatPHP(rec.withholdingTax)}</TableCell>
                  <TableCell className="text-xs text-right tabular-nums font-bold text-success">{formatPHP(rec.netPay)}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline" className={`text-[10px] ${STATUS_STYLES[rec.status]}`}>
                      {rec.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="pr-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setPayslipData({ emp, rec })}>
                          <FileText className="w-3.5 h-3.5 mr-2" /> View Payslip
                        </DropdownMenuItem>
                        {rec.status === 'Pending' && (
                          <DropdownMenuItem onClick={() => handleApproveOne(emp.id)}>
                            <CheckCircle2 className="w-3.5 h-3.5 mr-2" /> Approve
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem>
                          <Shield className="w-3.5 h-3.5 mr-2" /> View Contributions
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Payslip Preview Dialog */}
      {payslipData && (
        <PayslipDialog
          employee={payslipData.emp}
          record={payslipData.rec}
          onClose={() => setPayslipData(null)}
        />
      )}

      {/* Confirm Approve Dialog */}
      <AlertDialog open={approveDialogOpen} onOpenChange={setApproveDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Approve Payroll Run?</AlertDialogTitle>
            <AlertDialogDescription>
              You are about to approve payroll for {pendingCount} employees totaling{' '}
              <strong>{formatPHP(totalNet)}</strong> net payout. This action will mark all pending records
              as Approved and queue them for bank disbursement.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmApproveAll}>Confirm Approval</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
