'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Building2, Printer } from 'lucide-react'
import type { Employee, PayrollRecord } from '@/lib/payroll-data'
import { formatPHP } from '@/lib/payroll-calculations'

interface PayslipDialogProps {
  employee: Employee | null
  record: PayrollRecord | null
  onClose: () => void
}

export function PayslipDialog({ employee, record, onClose }: PayslipDialogProps) {
  if (!employee || !record) return null

  const handlePrint = () => window.print()

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-sm">Payslip Preview</DialogTitle>
            <Button variant="outline" size="sm" className="h-7 gap-1.5 text-xs" onClick={handlePrint}>
              <Printer className="w-3.5 h-3.5" /> Print
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4 text-xs" id="payslip-content">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                <Building2 className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">PayrollPH Inc.</p>
                <p className="text-[10px] text-muted-foreground">Makati City, Metro Manila, Philippines</p>
                <p className="text-[10px] text-muted-foreground">TIN: 123-456-789-000</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-foreground">PAY SLIP</p>
              <p className="text-muted-foreground">Period: May 1–15, 2025</p>
              <p className="text-muted-foreground">Pay Date: May 16, 2025</p>
            </div>
          </div>

          <Separator />

          {/* Employee Info */}
          <div className="grid grid-cols-2 gap-2 bg-muted/40 rounded-lg p-3">
            <div>
              <p className="text-muted-foreground">Employee Name</p>
              <p className="font-semibold text-foreground">{employee.name}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Employee No.</p>
              <p className="font-semibold text-foreground">{employee.employeeNo}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Position</p>
              <p className="font-medium text-foreground">{employee.position}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Department</p>
              <p className="font-medium text-foreground">{employee.department}</p>
            </div>
          </div>

          {/* Earnings */}
          <div>
            <p className="font-semibold text-foreground mb-2">EARNINGS</p>
            <div className="space-y-1.5">
              <PayslipRow label="Basic Pay" amount={record.basePay} />
              {record.overtimePay > 0 && <PayslipRow label="Overtime Pay" amount={record.overtimePay} />}
              {record.nsdPay > 0 && <PayslipRow label="Night Shift Differential" amount={record.nsdPay} sub="10% premium on NSD hours" />}
              {record.allowances > 0 && <PayslipRow label="Allowances" amount={record.allowances} />}
              {record.latenessDeduction > 0 && <PayslipRow label="Lateness Deduction" amount={-record.latenessDeduction} className="text-destructive" />}
              {record.absenceDeduction > 0 && <PayslipRow label="Absence Deduction" amount={-record.absenceDeduction} className="text-destructive" />}
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between font-semibold text-foreground">
              <span>GROSS PAY</span>
              <span className="tabular-nums">{formatPHP(record.grossPay)}</span>
            </div>
          </div>

          {/* Deductions */}
          <div>
            <p className="font-semibold text-foreground mb-2">DEDUCTIONS</p>
            <div className="space-y-1.5">
              <PayslipRow label="SSS Contribution (Employee Share)" amount={record.sssEmployee} sub="5% of MSC" />
              <PayslipRow label="PhilHealth (Employee Share)" amount={record.philhealthEmployee} sub="2.5% of monthly basic" />
              <PayslipRow label="Pag-IBIG (Employee Share)" amount={record.pagibigEmployee} sub="2% capped at ₱200" />
              <PayslipRow label="BIR Withholding Tax" amount={record.withholdingTax} sub="TRAIN Law progressive rate" />
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between font-semibold text-destructive">
              <span>TOTAL DEDUCTIONS</span>
              <span className="tabular-nums">({formatPHP(record.totalDeductions)})</span>
            </div>
          </div>

          {/* Employer Contributions (Info) */}
          <div className="bg-muted/30 rounded-lg p-3">
            <p className="font-semibold text-muted-foreground mb-2">EMPLOYER CONTRIBUTIONS (for reference)</p>
            <div className="space-y-1 text-muted-foreground">
              <div className="flex justify-between">
                <span>SSS (10% employer share)</span>
                <span className="tabular-nums">{formatPHP(record.sssEmployer)}</span>
              </div>
              <div className="flex justify-between">
                <span>PhilHealth (2.5% employer share)</span>
                <span className="tabular-nums">{formatPHP(record.philhealthEmployer)}</span>
              </div>
              <div className="flex justify-between">
                <span>Pag-IBIG (2% employer share)</span>
                <span className="tabular-nums">{formatPHP(record.pagibigEmployer)}</span>
              </div>
            </div>
          </div>

          {/* Net Pay */}
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="font-bold text-foreground text-sm">NET PAY</p>
              <p className="text-[10px] text-muted-foreground">Amount to be credited to bank account</p>
            </div>
            <p className="text-xl font-bold text-primary tabular-nums">{formatPHP(record.netPay)}</p>
          </div>

          <p className="text-[10px] text-muted-foreground text-center">
            This is a system-generated payslip. No signature required.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function PayslipRow({
  label,
  amount,
  sub,
  className,
}: {
  label: string
  amount: number
  sub?: string
  className?: string
}) {
  return (
    <div className={`flex justify-between items-start ${className ?? ''}`}>
      <div>
        <p>{label}</p>
        {sub && <p className="text-[10px] text-muted-foreground">{sub}</p>}
      </div>
      <span className="tabular-nums font-medium">{amount < 0 ? `(${formatPHP(Math.abs(amount))})` : formatPHP(amount)}</span>
    </div>
  )
}
