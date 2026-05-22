'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Search, MoreHorizontal, UserPlus, Mail, Calendar, TrendingUp } from 'lucide-react'
import { EMPLOYEES, type Employee } from '@/lib/payroll-data'
import { formatPHP } from '@/lib/payroll-calculations'

const STATUS_COLORS: Record<string, string> = {
  Regular: 'bg-success/10 text-success border-success/20',
  Probationary: 'bg-warning/10 text-warning-foreground border-warning/20',
  Contractual: 'bg-muted text-muted-foreground border-border',
}

const DEPT_COLORS: Record<string, string> = {
  Engineering: 'bg-primary/10 text-primary',
  Finance: 'bg-success/10 text-success',
  HR: 'bg-accent/10 text-accent',
  Operations: 'bg-warning/10 text-warning-foreground',
  Sales: 'bg-destructive/10 text-destructive',
  Marketing: 'bg-purple-500/10 text-purple-400',
}

export function EmployeeDirectory() {
  const [search, setSearch] = useState('')
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [filterDept, setFilterDept] = useState<string>('All')

  const departments = ['All', ...Array.from(new Set(EMPLOYEES.map(e => e.department)))]

  const filtered = EMPLOYEES.filter(e => {
    const matchSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.position.toLowerCase().includes(search.toLowerCase()) ||
      e.employeeNo.toLowerCase().includes(search.toLowerCase())
    const matchDept = filterDept === 'All' || e.department === filterDept
    return matchSearch && matchDept
  })

  return (
    <div className="p-6 space-y-5">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Employees', value: EMPLOYEES.length },
          { label: 'Regular', value: EMPLOYEES.filter(e => e.status === 'Regular').length },
          { label: 'Probationary', value: EMPLOYEES.filter(e => e.status === 'Probationary').length },
          { label: 'Departments', value: new Set(EMPLOYEES.map(e => e.department)).size },
        ].map(stat => (
          <Card key={stat.label} className="border-border">
            <CardContent className="pt-4 pb-4">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Table */}
      <Card className="border-border">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <CardTitle className="text-sm font-semibold">All Employees</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search employees..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="pl-8 h-8 w-48 text-xs"
                />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="h-8 text-xs">
                    {filterDept}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {departments.map(d => (
                    <DropdownMenuItem key={d} onClick={() => setFilterDept(d)}>{d}</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Button size="sm" className="h-8 text-xs gap-1.5">
                <UserPlus className="w-3.5 h-3.5" />
                Add Employee
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-xs pl-6">Employee</TableHead>
                <TableHead className="text-xs">Department</TableHead>
                <TableHead className="text-xs">Status</TableHead>
                <TableHead className="text-xs text-right">Daily Rate</TableHead>
                <TableHead className="text-xs text-right">Monthly Basic</TableHead>
                <TableHead className="text-xs">Date Hired</TableHead>
                <TableHead className="text-xs w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(emp => (
                <TableRow key={emp.id} className="border-border hover:bg-muted/30 cursor-pointer" onClick={() => setSelectedEmployee(emp)}>
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0">
                        {emp.avatar}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-foreground">{emp.name}</p>
                        <p className="text-[10px] text-muted-foreground">{emp.employeeNo} &middot; {emp.position}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`text-[10px] font-medium px-2 py-1 rounded-full ${DEPT_COLORS[emp.department] ?? ''}`}>
                      {emp.department}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-[10px] ${STATUS_COLORS[emp.status]}`}>
                      {emp.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-right tabular-nums font-medium">{formatPHP(emp.dailyRate)}</TableCell>
                  <TableCell className="text-xs text-right tabular-nums font-medium">{formatPHP(emp.monthlyBasic)}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{emp.dateHired}</TableCell>
                  <TableCell onClick={e => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedEmployee(emp)}>View Profile</DropdownMenuItem>
                        <DropdownMenuItem>Edit Employee</DropdownMenuItem>
                        <DropdownMenuItem>View Payslips</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground text-sm">No employees found.</div>
          )}
        </CardContent>
      </Card>

      {/* Employee Detail Dialog */}
      <Dialog open={!!selectedEmployee} onOpenChange={() => setSelectedEmployee(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm">Employee Profile</DialogTitle>
          </DialogHeader>
          {selectedEmployee && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-lg font-bold text-primary-foreground">
                  {selectedEmployee.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{selectedEmployee.name}</p>
                  <p className="text-xs text-muted-foreground">{selectedEmployee.position}</p>
                  <Badge variant="outline" className={`mt-1 text-[10px] ${STATUS_COLORS[selectedEmployee.status]}`}>
                    {selectedEmployee.status}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {[
                  { icon: <Mail className="w-3.5 h-3.5" />, label: 'Email', value: selectedEmployee.email },
                  { icon: <TrendingUp className="w-3.5 h-3.5" />, label: 'Department', value: selectedEmployee.department },
                  { icon: <Calendar className="w-3.5 h-3.5" />, label: 'Date Hired', value: selectedEmployee.dateHired },
                  { icon: <TrendingUp className="w-3.5 h-3.5" />, label: 'Employee No.', value: selectedEmployee.employeeNo },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-2">
                    <div className="text-muted-foreground mt-0.5">{item.icon}</div>
                    <div>
                      <p className="text-muted-foreground">{item.label}</p>
                      <p className="font-medium text-foreground truncate">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
                <div className="bg-muted/50 rounded-lg p-3">
                  <p className="text-[10px] text-muted-foreground">Daily Rate</p>
                  <p className="text-sm font-bold text-foreground tabular-nums">{formatPHP(selectedEmployee.dailyRate)}</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-3">
                  <p className="text-[10px] text-muted-foreground">Monthly Basic</p>
                  <p className="text-sm font-bold text-foreground tabular-nums">{formatPHP(selectedEmployee.monthlyBasic)}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
