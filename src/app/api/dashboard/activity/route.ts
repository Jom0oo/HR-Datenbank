import { NextRequest, NextResponse } from 'next/server'
import { getUserFromRequest } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

const actionTitles: Record<string, string> = {
  LOGIN: 'Anmeldung',
}

export async function GET(request: NextRequest) {
  const user = await getUserFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: 'Nicht autorisiert' }, { status: 401 })
  }

  const canSeeAll = user.role === 'ADMIN' || user.role === 'HRD'

  const logs = await prisma.log.findMany({
    where: canSeeAll ? undefined : { userId: user.id },
    orderBy: { timestamp: 'desc' },
    take: 10,
    include: { user: { select: { name: true } } },
  })

  return NextResponse.json(
    logs.map((log) => ({
      id: log.id,
      type: log.action === 'LOGIN' ? 'login' : 'approval',
      title: actionTitles[log.action] ?? log.action,
      description: log.user?.name ?? 'System',
      timestamp: log.timestamp.toISOString(),
      status: 'completed',
    }))
  )
}
