import type { Employee, AttendanceRecord, PayrollRecord } from './payroll-data'

// ─── SSS Contribution Table (2024) ────────────────────────────────────────────
// Total 15%: 5% employee, 10% employer, based on Monthly Salary Credit (MSC)
export function computeSSS(monthlyBasic: number): { employee: number; employer: number; total: number; msc: number } {
  // Simplified MSC brackets (representative sample)
  const brackets = [
    { min: 0, max: 4249.99, msc: 4000 },
    { min: 4250, max: 4749.99, msc: 4500 },
    { min: 4750, max: 5249.99, msc: 5000 },
    { min: 5250, max: 5749.99, msc: 5500 },
    { min: 5750, max: 6249.99, msc: 6000 },
    { min: 6250, max: 6749.99, msc: 6500 },
    { min: 6750, max: 7249.99, msc: 7000 },
    { min: 7250, max: 7749.99, msc: 7500 },
    { min: 7750, max: 8249.99, msc: 8000 },
    { min: 8250, max: 8749.99, msc: 8500 },
    { min: 8750, max: 9249.99, msc: 9000 },
    { min: 9250, max: 9749.99, msc: 9500 },
    { min: 9750, max: 10249.99, msc: 10000 },
    { min: 10250, max: 10749.99, msc: 10500 },
    { min: 10750, max: 11249.99, msc: 11000 },
    { min: 11250, max: 11749.99, msc: 11500 },
    { min: 11750, max: 12249.99, msc: 12000 },
    { min: 12250, max: 12749.99, msc: 12500 },
    { min: 12750, max: 13249.99, msc: 13000 },
    { min: 13250, max: 13749.99, msc: 13500 },
    { min: 13750, max: 14249.99, msc: 14000 },
    { min: 14250, max: 14749.99, msc: 14500 },
    { min: 14750, max: 15249.99, msc: 15000 },
    { min: 15250, max: 15749.99, msc: 15500 },
    { min: 15750, max: 16249.99, msc: 16000 },
    { min: 16250, max: 16749.99, msc: 16500 },
    { min: 16750, max: 17249.99, msc: 17000 },
    { min: 17250, max: 17749.99, msc: 17500 },
    { min: 17750, max: 18249.99, msc: 18000 },
    { min: 18250, max: 18749.99, msc: 18500 },
    { min: 18750, max: 19249.99, msc: 19000 },
    { min: 19250, max: 19749.99, msc: 19500 },
    { min: 19750, max: 20249.99, msc: 20000 },
    { min: 20250, max: 24749.99, msc: 20000 },
    { min: 24750, max: 29749.99, msc: 25000 },
    { min: 29750, max: Infinity, msc: 30000 },
  ]

  const bracket = brackets.find(b => monthlyBasic >= b.min && monthlyBasic <= b.max)
  const msc = bracket?.msc ?? 30000

  const employee = Math.round(msc * 0.05)
  const employer = Math.round(msc * 0.10)

  // If monthly basic > 30000, MSC is capped at 30000
  return { employee, employer, total: employee + employer, msc }
}

// ─── PhilHealth Contribution ──────────────────────────────────────────────────
// 5% of monthly basic salary, split 2.5/2.5, capped at ₱100,000 salary ceiling
export function computePhilHealth(monthlyBasic: number): { employee: number; employer: number; total: number } {
  const CEILING = 100000
  const FLOOR = 10000
  const RATE = 0.05

  const basis = Math.min(Math.max(monthlyBasic, FLOOR), CEILING)
  const total = basis * RATE
  const employee = total / 2
  const employer = total / 2

  return { employee: Math.round(employee), employer: Math.round(employer), total: Math.round(total) }
}

// ─── Pag-IBIG Contribution ────────────────────────────────────────────────────
// 2% each employee & employer, salary base capped at ₱10,000 (max ₱200 each)
export function computePagIBIG(monthlyBasic: number): { employee: number; employer: number; total: number } {
  const CAP = 10000
  const RATE = 0.02

  const basis = Math.min(monthlyBasic, CAP)
  const employee = basis * RATE
  const employer = basis * RATE

  return { employee: Math.round(employee), employer: Math.round(employer), total: Math.round(employee + employer) }
}

// ─── BIR Withholding Tax (Monthly, Train Law) ─────────────────────────────────
export function computeWithholdingTax(taxableIncome: number): number {
  if (taxableIncome <= 20833) return 0
  if (taxableIncome <= 33333) return (taxableIncome - 20833) * 0.15
  if (taxableIncome <= 66667) return 1875 + (taxableIncome - 33333) * 0.20
  if (taxableIncome <= 166667) return 8541.80 + (taxableIncome - 66667) * 0.25
  if (taxableIncome <= 666667) return 33541.80 + (taxableIncome - 166667) * 0.30
  return 183541.80 + (taxableIncome - 666667) * 0.35
}

// ─── OT Pay Multipliers ───────────────────────────────────────────────────────
export function getOTMultiplier(type: AttendanceRecord['overtimeType']): number {
  switch (type) {
    case 'regular': return 1.25
    case 'restday': return 1.69
    case 'special_holiday': return 1.69
    case 'regular_holiday': return 2.60
    default: return 1
  }
}

// ─── Full Payroll Computation ─────────────────────────────────────────────────
export function computePayroll(employee: Employee, attendanceRecords: AttendanceRecord[]): PayrollRecord {
  const hourlyRate = employee.dailyRate / 8
  const minuteRate = hourlyRate / 60

  let basePay = 0
  let overtimePay = 0
  let nsdPay = 0
  let totalAllowances = 0
  let latenessDeduction = 0
  let absenceDeduction = 0

  for (const rec of attendanceRecords) {
    if (rec.isAbsent) {
      absenceDeduction += employee.dailyRate
      continue
    }

    const daysWorked = rec.hoursWorked / 8
    basePay += daysWorked * employee.dailyRate

    // Lateness deduction
    latenessDeduction += rec.minutesLate * minuteRate

    // OT Pay
    if (rec.overtimeHours > 0 && rec.overtimeType !== 'none') {
      const multiplier = getOTMultiplier(rec.overtimeType)
      overtimePay += rec.overtimeHours * hourlyRate * multiplier
    }

    // Night Shift Differential (10% premium on NSD hours, stacked on base rate)
    if (rec.nsdHours > 0) {
      nsdPay += rec.nsdHours * hourlyRate * 0.10
    }

    totalAllowances += rec.allowances
  }

  const grossPay = basePay + overtimePay + nsdPay + totalAllowances - latenessDeduction - absenceDeduction

  // Statutory deductions computed on monthly basic
  const sss = computeSSS(employee.monthlyBasic)
  const philhealth = computePhilHealth(employee.monthlyBasic)
  const pagibig = computePagIBIG(employee.monthlyBasic)

  // Taxable income = Gross - (SSS employee + PhilHealth employee + PagIBIG employee)
  const taxableIncome = grossPay - sss.employee - philhealth.employee - pagibig.employee
  const withholdingTax = Math.max(0, computeWithholdingTax(taxableIncome))

  const totalDeductions =
    sss.employee + philhealth.employee + pagibig.employee + withholdingTax + latenessDeduction + absenceDeduction

  const netPay = grossPay - totalDeductions

  return {
    employeeId: employee.id,
    period: '2025-05-1',
    grossPay: Math.round(grossPay * 100) / 100,
    basePay: Math.round(basePay * 100) / 100,
    overtimePay: Math.round(overtimePay * 100) / 100,
    nsdPay: Math.round(nsdPay * 100) / 100,
    allowances: Math.round(totalAllowances * 100) / 100,
    latenessDeduction: Math.round(latenessDeduction * 100) / 100,
    absenceDeduction: Math.round(absenceDeduction * 100) / 100,
    sssEmployee: sss.employee,
    sssEmployer: sss.employer,
    philhealthEmployee: philhealth.employee,
    philhealthEmployer: philhealth.employer,
    pagibigEmployee: pagibig.employee,
    pagibigEmployer: pagibig.employer,
    withholdingTax: Math.round(withholdingTax * 100) / 100,
    totalDeductions: Math.round(totalDeductions * 100) / 100,
    netPay: Math.round(netPay * 100) / 100,
    status: 'Pending',
  }
}

// ─── Formatter ────────────────────────────────────────────────────────────────
export function formatPHP(amount: number): string {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
  }).format(amount)
}
