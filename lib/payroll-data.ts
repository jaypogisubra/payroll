export type Department = 'Engineering' | 'Finance' | 'HR' | 'Operations' | 'Sales' | 'Marketing'
export type EmploymentStatus = 'Regular' | 'Probationary' | 'Contractual'
export type PayrollStatus = 'Pending' | 'Approved' | 'Processing' | 'Released'

export interface Employee {
  id: string
  employeeNo: string
  name: string
  position: string
  department: Department
  status: EmploymentStatus
  dailyRate: number
  monthlyBasic: number
  email: string
  dateHired: string
  avatar: string
}

export interface AttendanceRecord {
  employeeId: string
  date: string
  timeIn: string
  timeOut: string
  hoursWorked: number
  overtimeHours: number
  overtimeType: 'regular' | 'restday' | 'special_holiday' | 'regular_holiday' | 'none'
  nsdHours: number // night shift differential hours (10pm-6am)
  isAbsent: boolean
  minutesLate: number
  allowances: number
}

export interface PayrollRecord {
  employeeId: string
  period: string
  grossPay: number
  basePay: number
  overtimePay: number
  nsdPay: number
  allowances: number
  latenessDeduction: number
  absenceDeduction: number
  sssEmployee: number
  sssEmployer: number
  philhealthEmployee: number
  philhealthEmployer: number
  pagibigEmployee: number
  pagibigEmployer: number
  withholdingTax: number
  totalDeductions: number
  netPay: number
  status: PayrollStatus
}

export const EMPLOYEES: Employee[] = [
  {
    id: 'E001',
    employeeNo: 'EMP-2024-001',
    name: 'Maria Santos',
    position: 'Senior Software Engineer',
    department: 'Engineering',
    status: 'Regular',
    dailyRate: 3200,
    monthlyBasic: 83200,
    email: 'maria.santos@company.ph',
    dateHired: '2021-03-15',
    avatar: 'MS',
  },
  {
    id: 'E002',
    employeeNo: 'EMP-2024-002',
    name: 'Juan dela Cruz',
    position: 'Finance Manager',
    department: 'Finance',
    status: 'Regular',
    dailyRate: 3600,
    monthlyBasic: 93600,
    email: 'juan.delacruz@company.ph',
    dateHired: '2019-07-01',
    avatar: 'JC',
  },
  {
    id: 'E003',
    employeeNo: 'EMP-2024-003',
    name: 'Ana Reyes',
    position: 'HR Specialist',
    department: 'HR',
    status: 'Regular',
    dailyRate: 2200,
    monthlyBasic: 57200,
    email: 'ana.reyes@company.ph',
    dateHired: '2022-01-10',
    avatar: 'AR',
  },
  {
    id: 'E004',
    employeeNo: 'EMP-2024-004',
    name: 'Carlo Bautista',
    position: 'Operations Lead',
    department: 'Operations',
    status: 'Regular',
    dailyRate: 2800,
    monthlyBasic: 72800,
    email: 'carlo.bautista@company.ph',
    dateHired: '2020-11-20',
    avatar: 'CB',
  },
  {
    id: 'E005',
    employeeNo: 'EMP-2024-005',
    name: 'Liza Manalo',
    position: 'Sales Executive',
    department: 'Sales',
    status: 'Regular',
    dailyRate: 2000,
    monthlyBasic: 52000,
    email: 'liza.manalo@company.ph',
    dateHired: '2023-02-14',
    avatar: 'LM',
  },
  {
    id: 'E006',
    employeeNo: 'EMP-2024-006',
    name: 'Ramon Villanueva',
    position: 'Marketing Specialist',
    department: 'Marketing',
    status: 'Regular',
    dailyRate: 2400,
    monthlyBasic: 62400,
    email: 'ramon.villanueva@company.ph',
    dateHired: '2022-06-01',
    avatar: 'RV',
  },
  {
    id: 'E007',
    employeeNo: 'EMP-2024-007',
    name: 'Cristina Ocampo',
    position: 'Junior Developer',
    department: 'Engineering',
    status: 'Probationary',
    dailyRate: 1600,
    monthlyBasic: 41600,
    email: 'cristina.ocampo@company.ph',
    dateHired: '2024-02-01',
    avatar: 'CO',
  },
  {
    id: 'E008',
    employeeNo: 'EMP-2024-008',
    name: 'Benedict Tan',
    position: 'Accountant',
    department: 'Finance',
    status: 'Regular',
    dailyRate: 1800,
    monthlyBasic: 46800,
    email: 'benedict.tan@company.ph',
    dateHired: '2021-09-15',
    avatar: 'BT',
  },
]

export const ATTENDANCE_DATA: AttendanceRecord[] = [
  { employeeId: 'E001', date: '2025-05-01', timeIn: '08:02', timeOut: '20:30', hoursWorked: 8, overtimeHours: 4, overtimeType: 'regular', nsdHours: 2, isAbsent: false, minutesLate: 2, allowances: 500 },
  { employeeId: 'E001', date: '2025-05-02', timeIn: '08:00', timeOut: '17:00', hoursWorked: 8, overtimeHours: 0, overtimeType: 'none', nsdHours: 0, isAbsent: false, minutesLate: 0, allowances: 500 },
  { employeeId: 'E001', date: '2025-05-05', timeIn: '08:00', timeOut: '22:30', hoursWorked: 8, overtimeHours: 4, overtimeType: 'regular', nsdHours: 0.5, isAbsent: false, minutesLate: 0, allowances: 500 },
  { employeeId: 'E001', date: '2025-05-06', timeIn: '', timeOut: '', hoursWorked: 0, overtimeHours: 0, overtimeType: 'none', nsdHours: 0, isAbsent: true, minutesLate: 0, allowances: 0 },
  { employeeId: 'E002', date: '2025-05-01', timeIn: '08:00', timeOut: '17:00', hoursWorked: 8, overtimeHours: 0, overtimeType: 'none', nsdHours: 0, isAbsent: false, minutesLate: 0, allowances: 1000 },
  { employeeId: 'E002', date: '2025-05-02', timeIn: '08:30', timeOut: '17:30', hoursWorked: 8, overtimeHours: 0, overtimeType: 'none', nsdHours: 0, isAbsent: false, minutesLate: 30, allowances: 1000 },
  { employeeId: 'E003', date: '2025-05-01', timeIn: '08:05', timeOut: '19:00', hoursWorked: 8, overtimeHours: 3, overtimeType: 'regular', nsdHours: 0, isAbsent: false, minutesLate: 5, allowances: 300 },
  { employeeId: 'E004', date: '2025-05-01', timeIn: '08:00', timeOut: '23:00', hoursWorked: 8, overtimeHours: 6, overtimeType: 'regular', nsdHours: 1, isAbsent: false, minutesLate: 0, allowances: 800 },
  { employeeId: 'E005', date: '2025-05-01', timeIn: '08:15', timeOut: '17:00', hoursWorked: 8, overtimeHours: 0, overtimeType: 'none', nsdHours: 0, isAbsent: false, minutesLate: 15, allowances: 500 },
  { employeeId: 'E006', date: '2025-05-01', timeIn: '08:00', timeOut: '17:00', hoursWorked: 8, overtimeHours: 0, overtimeType: 'none', nsdHours: 0, isAbsent: false, minutesLate: 0, allowances: 400 },
  { employeeId: 'E007', date: '2025-05-01', timeIn: '08:00', timeOut: '17:00', hoursWorked: 8, overtimeHours: 0, overtimeType: 'none', nsdHours: 0, isAbsent: false, minutesLate: 0, allowances: 200 },
  { employeeId: 'E008', date: '2025-05-01', timeIn: '08:00', timeOut: '20:00', hoursWorked: 8, overtimeHours: 3, overtimeType: 'regular', nsdHours: 0, isAbsent: false, minutesLate: 0, allowances: 300 },
]

export const PAYROLL_PERIODS = [
  { label: 'May 1–15, 2025', value: '2025-05-1' },
  { label: 'April 16–30, 2025', value: '2025-04-2' },
  { label: 'April 1–15, 2025', value: '2025-04-1' },
  { label: 'March 16–31, 2025', value: '2025-03-2' },
]
