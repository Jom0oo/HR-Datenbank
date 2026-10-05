import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function ComingSoon({ title }: { title: string }) {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-white">{title}</h1>
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-white">In Bearbeitung</CardTitle>
          <CardDescription className="text-gray-400">
            Dieser Bereich ist noch nicht verfügbar.
          </CardDescription>
        </CardHeader>
        <CardContent />
      </Card>
    </div>
  )
}
