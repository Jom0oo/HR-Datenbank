import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDate } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function ExamsPage() {
  const exams = await prisma.exam.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      creator: { select: { name: true } },
      _count: { select: { questions: true, submissions: true } },
    },
  })

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Prüfungen</h1>
        <p className="text-gray-400">{exams.length} Prüfungen verfügbar</p>
      </div>
      {exams.length === 0 ? (
        <p className="text-gray-500">Keine Prüfungen vorhanden</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exams.map((exam) => (
            <Card key={exam.id} className="glass-card">
              <CardHeader>
                <CardTitle className="text-white">{exam.title}</CardTitle>
                {exam.description && (
                  <CardDescription className="text-gray-400">{exam.description}</CardDescription>
                )}
              </CardHeader>
              <CardContent className="text-sm text-gray-300 space-y-1">
                <p>{exam._count.questions} Fragen · {exam._count.submissions} Abgaben</p>
                <p className="text-gray-500">
                  Erstellt von {exam.creator.name} am {formatDate(exam.createdAt)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
