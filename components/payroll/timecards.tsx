'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Clock, AlertTriangle, CheckCircle2, Moon, Pencil, Plus } from 'lucide-react'
import { EMPLOYEES, ATTENDANCE_DATA, type AttendanceRecord } from '@/lib/payroll-data'
import { formatPHP } from '@/lib/payroll-calculations'

const OT_LABELS: Record<AttendanceRecord['overtimeType'], string> = {
  none: '—',
  regular: 'Regular OT (125%)',
  restday: 'Rest Day OT (169%)',
  special_holiday: 'Spec. Holiday (169%)',
  regular_holiday: 'Reg. Holiday (260%)',
}

export function TimecardsPage() {
  const [selectedEmp, setSelectedEmp] = useState('All')
  const [editRecord, setEditRecord] = useState<AttendanceRecord | null>(null)
  const [records, setRecords] = useState<AttendanceRecord[]>(ATTENDANCE_DATA)

  const filtered = selectedEmp === 'All'
    ? records
    : records.filter(r => r.employeeId === selectedEmp)

  const getEmployee = (id: string) => EMPLOYEES.find(e => e.id === id)

  const handleSave = (updated: AttendanceRecord) => {
    setRecords(prev => prev.map(r =>
      r.employeeId === updated.employeeId && r.date === updated.date ? updated : r
    ))
    setEditRecord(null)
  }

  const totalOTHours = filtered.reduce((s, r) => s + r.overtimeHours, 0)
  const totalLateMinutes = filtered.reduce((s, r) => s + r.minutesLate, 0)
  const totalAbsent = filtered.filter(r => r.isAbsent).length
  const totalNSD = filtered.reduce((s, r) => s + r.nsdHours, 0)

  return (
    <div className="p-6 space-y-5">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <SummaryCard icon={<Clock className="w-4 h-4 text-primary" />} label="Total OT Hours" value={`${totalOTHours.toFixed(1)} hrs`} sub="This period" />
        <SummaryCard icon={<Moon className="w-4 h-4 text-accent" />} label="NSD Hours" value={`${totalNSD.toFixed(1)} hrs`} sub="Night shift diff." />
        <SummaryCard icon={<AlertTriangle className="w-4 h-4 text-warning-foreground" />} label="Late Instances" value={`${totalLateMinutes} mins`} sub="Total lateness" />
        <SummaryCard icon={<CheckCircle2 className="w-4 h-4 text-destructive" />} label="Absent Days" value={String(totalAbsent)} sub="Deducted from pay" />
      </div>

      {/* Filter + Table */}
      <Card className="border-border">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <CardTitle className="text-sm font-semibold">Attendance Records — May 1–15, 2025</CardTitle>
            <div className="flex items-center gap-2">
              <Select value={selectedEmp} onValueChange={setSelectedEmp}>
                <SelectTrigger className="h-8 w-48 text-xs">
                  <SelectValue placeholder="Filter by employee" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Employees</SelectItem>
                  {EMPLOYEES.map(e => (
                    <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button size="sm" className="h-8 text-xs gap-1.5">
                <Plus className="w-3.5 h-3.5" /> Add Record
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-xs pl-6">Employee</TableHead>
                <TableHead className="text-xs">Date</TableHead>
                <TableHead className="text-xs">Time In/Out</TableHead>
                <TableHead className="text-xs text-center">Hrs Worked</TableHead>
                <TableHead className="text-xs">OT Type</TableHead>
                <TableHead className="text-xs text-center">OT Hrs</TableHead>
                <TableHead className="text-xs text-center">NSD Hrs</TableHead>
                <TableHead className="text-xs text-center">Late (min)</TableHead>
                <TableHead className="text-xs text-center">Status</TableHead>
                <TableHead className="text-xs text-right pr-6">Allowance</TableHead>
                <TableHead className="text-xs w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((rec, i) => {
                const emp = getEmployee(rec.employeeId)
                return (
                  <TableRow key={i} className="border-border hover:bg-muted/30">
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground shrink-0">
                          {emp?.avatar}
                        </div>
                        <span className="text-xs font-medium">{emp?.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{rec.date}</TableCell>
                    <TableCell className="text-xs tabular-nums">
                      {rec.isAbsent ? <span className="text-muted-foreground">—</span> : `${rec.timeIn} → ${rec.timeOut}`}
                    </TableCell>
                    <TableCell className="text-xs text-center tabular-nums">{rec.isAbsent ? '0' : rec.hoursWorked}</TableCell>
                    <TableCell className="text-xs">
                      {rec.overtimeType !== 'none'
                        ? <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary border-primary/20">{OT_LABELS[rec.overtimeType]}</Badge>
                        : <span className="text-muted-foreground">—</span>}
                    </TableCell>
                    <TableCell className="text-xs text-center tabular-nums text-primary font-medium">{rec.overtimeHours > 0 ? rec.overtimeHours : '—'}</TableCell>
                    <TableCell className="text-xs text-center tabular-nums">
                      {rec.nsdHours > 0
                        ? <span className="text-accent font-medium">{rec.nsdHours}</span>
                        : <span className="text-muted-foreground">—</span>}
                    </TableCell>
                    <TableCell className="text-xs text-center tabular-nums">
                      {rec.minutesLate > 0
                        ? <span className="text-warning-foreground font-medium">{rec.minutesLate}</span>
                        : <span className="text-muted-foreground">—</span>}
                    </TableCell>
                    <TableCell className="text-center">
                      {rec.isAbsent
                        ? <Badge variant="outline" className="text-[10px] bg-destructive/10 text-destructive border-destructive/20">Absent</Badge>
                        : <Badge variant="outline" className="text-[10px] bg-success/10 text-success border-success/20">Present</Badge>}
                    </TableCell>
                    <TableCell className="text-xs text-right tabular-nums pr-6">{formatPHP(rec.allowances)}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditRecord({ ...rec })}>
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      {editRecord && (
        <EditAttendanceDialog
          record={editRecord}
          employeeName={getEmployee(editRecord.employeeId)?.name ?? ''}
          onSave={handleSave}
          onClose={() => setEditRecord(null)}
        />
      )}
    </div>
  )
}

function SummaryCard({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return (
    <Card className="border-border">
      <CardContent className="pt-4 pb-4">
        <div className="flex items-center gap-2 mb-2">{icon}<span className="text-xs text-muted-foreground">{label}</span></div>
        <p className="text-xl font-bold text-foreground tabular-nums">{value}</p>
        <p className="text-[10px] text-muted-foreground/70 mt-0.5">{sub}</p>
      </CardContent>
    </Card>
  )
}

function EditAttendanceDialog({
  record,
  employeeName,
  onSave,
  onClose,
}: {
  record: AttendanceRecord
  employeeName: string
  onSave: (r: AttendanceRecord) => void
  onClose: () => void
}) {
  const [form, setForm] = useState({ ...record })

  const set = (key: keyof AttendanceRecord, value: string | number | boolean) =>
    setForm(prev => ({ ...prev, [key]: value }))

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-sm">Edit Attendance — {employeeName} ({form.date})</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="space-y-1.5">
            <Label className="text-xs">Time In</Label>
            <Input value={form.timeIn} onChange={e => set('timeIn', e.target.value)} className="h-8 text-xs" disabled={form.isAbsent} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Time Out</Label>
            <Input value={form.timeOut} onChange={e => set('timeOut', e.target.value)} className="h-8 text-xs" disabled={form.isAbsent} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Hours Worked</Label>
            <Input type="number" value={form.hoursWorked} onChange={e => set('hoursWorked', parseFloat(e.target.value))} className="h-8 text-xs" disabled={form.isAbsent} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">OT Hours</Label>
            <Input type="number" value={form.overtimeHours} onChange={e => set('overtimeHours', parseFloat(e.target.value))} className="h-8 text-xs" disabled={form.isAbsent} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">OT Type</Label>
            <Select value={form.overtimeType} onValueChange={v => set('overtimeType', v as AttendanceRecord['overtimeType'])}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="regular">Regular OT (125%)</SelectItem>
                <SelectItem value="restday">Rest Day OT (169%)</SelectItem>
                <SelectItem value="special_holiday">Spec. Holiday (169%)</SelectItem>
                <SelectItem value="regular_holiday">Reg. Holiday (260%)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">NSD Hours (10pm–6am)</Label>
            <Input type="number" value={form.nsdHours} onChange={e => set('nsdHours', parseFloat(e.target.value))} className="h-8 text-xs" disabled={form.isAbsent} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Minutes Late</Label>
            <Input type="number" value={form.minutesLate} onChange={e => set('minutesLate', parseInt(e.target.value))} className="h-8 text-xs" disabled={form.isAbsent} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Allowances (₱)</Label>
            <Input type="number" value={form.allowances} onChange={e => set('allowances', parseFloat(e.target.value))} className="h-8 text-xs" />
          </div>
          <div className="flex items-center gap-2 col-span-2 pt-1">
            <input type="checkbox" id="absent" checked={form.isAbsent} onChange={e => set('isAbsent', e.target.checked)} className="rounded" />
            <Label htmlFor="absent" className="text-xs cursor-pointer">Mark as Absent (deduct full day)</Label>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" size="sm" onClick={onClose}>Cancel</Button>
          <Button size="sm" onClick={() => onSave(form)}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
