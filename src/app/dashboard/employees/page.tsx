import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate, getRoleText, getStatusColor, getStatusText } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function EmployeesPage() {
  const user = await getCurrentUser()
  if (!user || (user.role !== 'ADMIN' && user.role !== 'HRD')) {
    redirect('/dashboard')
  }

  const employees = await prisma.user.findMany({
    orderBy: { name: 'asc' },
    select: {
      id: true,
      name: true,
      email: true,
      badgeNumber: true,
      rank: true,
      department: true,
      role: true,
      status: true,
      hireDate: true,
    },
  })

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Mitarbeiterliste</h1>
        <p className="text-gray-400">{employees.length} Mitarbeiter im System</p>
      </div>
      <Card className="glass-card">
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-gray-400 border-b border-white/10">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Dienstnummer</th>
                <th className="p-4">Rang</th>
                <th className="p-4">Abteilung</th>
                <th className="p-4">Rolle</th>
                <th className="p-4">Status</th>
                <th className="p-4">Eingestellt</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id} className="border-b border-white/5 text-gray-200">
                  <td className="p-4">
                    <div className="font-medium text-white">{employee.name}</div>
                    <div className="text-xs text-gray-400">{employee.email}</div>
                  </td>
                  <td className="p-4">{employee.badgeNumber ?? '–'}</td>
                  <td className="p-4">{employee.rank}</td>
                  <td className="p-4">{employee.department}</td>
                  <td className="p-4">{getRoleText(employee.role)}</td>
                  <td className="p-4">
                    <Badge className={getStatusColor(employee.status)}>
                      {getStatusText(employee.status)}
                    </Badge>
                  </td>
                  <td className="p-4">{formatDate(employee.hireDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
