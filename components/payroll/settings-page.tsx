'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CheckCircle2, Building2, Calendar, Bell, Shield, Database, Banknote } from 'lucide-react'
import { useTheme } from 'next-themes'

export function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    await new Promise(r => setTimeout(r, 600))
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="p-6 space-y-5 max-w-4xl">
      <Tabs defaultValue="company">
        <TabsList className="h-8 mb-4">
          <TabsTrigger value="company" className="text-xs h-6">Company</TabsTrigger>
          <TabsTrigger value="payroll" className="text-xs h-6">Payroll Rules</TabsTrigger>
          <TabsTrigger value="notifications" className="text-xs h-6">Notifications</TabsTrigger>
          <TabsTrigger value="security" className="text-xs h-6">Security & Access</TabsTrigger>
        </TabsList>

        {/* Company Settings */}
        <TabsContent value="company" className="space-y-4 mt-0">
          <Card className="border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-primary/10"><Building2 className="w-4 h-4 text-primary" /></div>
                <div>
                  <CardTitle className="text-sm">Company Information</CardTitle>
                  <CardDescription className="text-xs mt-0.5">Update your company details for payslips and statutory forms.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Company Name" defaultValue="PayrollPH Inc." />
                <FormField label="TIN (Tax Identification Number)" defaultValue="123-456-789-000" />
                <FormField label="SSS Employer Number" defaultValue="03-9876543-2" />
                <FormField label="PhilHealth Employer Number" defaultValue="PH-EMP-12345" />
                <FormField label="Pag-IBIG MID" defaultValue="PAGIBIG-00123" />
                <FormField label="BIR RDO Code" defaultValue="050" />
                <div className="md:col-span-2">
                  <FormField label="Registered Address" defaultValue="28F Ayala Tower, Makati City, Metro Manila 1226" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-accent/10"><Calendar className="w-4 h-4 text-accent" /></div>
                <div>
                  <CardTitle className="text-sm">Payroll Schedule</CardTitle>
                  <CardDescription className="text-xs mt-0.5">Configure cut-off dates and pay schedules.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs">Payroll Frequency</Label>
                  <Select defaultValue="semi">
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="semi">Semi-Monthly (1st and 16th)</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Working Hours per Day</Label>
                  <Input defaultValue="8" className="h-8 text-xs" type="number" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">1st Period Cut-off</Label>
                  <Input defaultValue="15" className="h-8 text-xs" type="number" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">2nd Period Cut-off</Label>
                  <Input defaultValue="30" className="h-8 text-xs" type="number" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payroll Rules */}
        <TabsContent value="payroll" className="space-y-4 mt-0">
          <Card className="border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-success/10"><Banknote className="w-4 h-4 text-success" /></div>
                <div>
                  <CardTitle className="text-sm">Overtime & Premium Rates</CardTitle>
                  <CardDescription className="text-xs mt-0.5">These are set per DOLE Labor Code. Modify only if legally updated.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <RateField label="Regular OT Rate" value="125%" badge="DOLE" />
                <RateField label="Rest Day / Special Holiday OT" value="169%" badge="DOLE" />
                <RateField label="Regular Holiday OT" value="260%" badge="DOLE" />
                <RateField label="Night Shift Differential" value="+10%" badge="DOLE" />
              </div>
              <Separator className="my-1" />
              <ToggleField label="Auto-compute OT from time records" defaultChecked />
              <ToggleField label="Apply NSD automatically for records between 10PM–6AM" defaultChecked />
              <ToggleField label="Deduct absent days from gross pay" defaultChecked />
              <ToggleField label="Deduct lateness by minute" defaultChecked />
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-warning/10"><Shield className="w-4 h-4 text-warning-foreground" /></div>
                <div>
                  <CardTitle className="text-sm">Statutory Contributions</CardTitle>
                  <CardDescription className="text-xs mt-0.5">Government-mandated deduction configurations.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <RateField label="SSS Employee Rate" value="5%" badge="SSS" />
                <RateField label="SSS Employer Rate" value="10%" badge="SSS" />
                <RateField label="PhilHealth Rate (each)" value="2.5%" badge="PHIC" />
                <RateField label="PhilHealth Ceiling" value="₱100,000" badge="PHIC" />
                <RateField label="Pag-IBIG Rate (each)" value="2%" badge="HDMF" />
                <RateField label="Pag-IBIG Max Base" value="₱10,000" badge="HDMF" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="space-y-4 mt-0">
          <Card className="border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-primary/10"><Bell className="w-4 h-4 text-primary" /></div>
                <div>
                  <CardTitle className="text-sm">Notification Preferences</CardTitle>
                  <CardDescription className="text-xs mt-0.5">Control which alerts you receive.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <ToggleField label="Payroll approval required reminder" defaultChecked />
              <ToggleField label="Statutory filing deadline alerts (3 days before due)" defaultChecked />
              <ToggleField label="Bank file successfully generated" defaultChecked />
              <ToggleField label="New employee added to payroll" />
              <ToggleField label="Late submission of timecards" defaultChecked />
              <ToggleField label="Email summary after each payroll run" />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="space-y-4 mt-0">
          <Card className="border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-destructive/10"><Shield className="w-4 h-4 text-destructive" /></div>
                <div>
                  <CardTitle className="text-sm">Access & Security</CardTitle>
                  <CardDescription className="text-xs mt-0.5">Manage roles, permissions, and security settings.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <ToggleField label="Require 2-step approval for payroll release" defaultChecked />
              <ToggleField label="Audit log all payroll changes" defaultChecked />
              <ToggleField label="Lock payroll records after approval" defaultChecked />
              <ToggleField label="Enforce IP whitelist for admin access" />
              <Separator className="my-1" />
              <div className="space-y-1.5">
                <Label className="text-xs">Appearance</Label>
                <Select value={theme} onValueChange={setTheme}>
                  <SelectTrigger className="h-8 text-xs w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light Mode</SelectItem>
                    <SelectItem value="dark">Dark Mode</SelectItem>
                    <SelectItem value="system">System Default</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-muted"><Database className="w-4 h-4 text-muted-foreground" /></div>
                <CardTitle className="text-sm">Data & Backup</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Last Backup</p>
                  <p className="text-muted-foreground">May 21, 2025 at 11:00 PM</p>
                </div>
                <Button variant="outline" size="sm" className="h-7 text-xs">Backup Now</Button>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Export All Records</p>
                  <p className="text-muted-foreground">Download payroll data as CSV/Excel</p>
                </div>
                <Button variant="outline" size="sm" className="h-7 text-xs">Export</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex items-center gap-3">
        <Button size="sm" onClick={handleSave} className="gap-1.5">
          {saved && <CheckCircle2 className="w-3.5 h-3.5" />}
          {saved ? 'Saved!' : 'Save Changes'}
        </Button>
        <Button variant="outline" size="sm">Discard</Button>
      </div>
    </div>
  )
}

function FormField({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      <Input defaultValue={defaultValue} className="h-8 text-xs" />
    </div>
  )
}

function RateField({ label, value, badge }: { label: string; value: string; badge?: string }) {
  return (
    <div className="flex items-center justify-between bg-muted/40 rounded-lg px-3 py-2">
      <div>
        <p className="text-xs font-medium text-foreground">{label}</p>
        {badge && <Badge variant="outline" className="text-[10px] mt-0.5 h-4">{badge}</Badge>}
      </div>
      <span className="text-sm font-bold text-primary tabular-nums">{value}</span>
    </div>
  )
}

function ToggleField({ label, defaultChecked = false }: { label: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked)
  return (
    <div className="flex items-center justify-between">
      <Label className="text-xs text-foreground cursor-pointer">{label}</Label>
      <Switch checked={checked} onCheckedChange={setChecked} />
    </div>
  )
}
