import { NextRequest, NextResponse } from 'next/server'
import { getUserFromRequest } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const user = await getUserFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: 'Nicht autorisiert' }, { status: 401 })
  }

  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)

  const [totalEmployees, activeEmployees, suspendedEmployees, recentExams, pendingApprovals] =
    await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { status: 'ACTIVE' } }),
      prisma.user.count({ where: { status: 'SUSPENDED' } }),
      prisma.exam.count({ where: { createdAt: { gte: thirtyDaysAgo } } }),
      prisma.approval.count({ where: { status: 'PENDING' } }),
    ])

  return NextResponse.json({
    totalEmployees,
    activeEmployees,
    suspendedEmployees,
    recentExams,
    pendingApprovals,
  })
}
