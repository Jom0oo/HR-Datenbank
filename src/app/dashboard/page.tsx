'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  ClipboardList, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertCircle,
  BookOpen,
  Plus
} from 'lucide-react'
import { formatDateTime } from '@/lib/utils'

interface DashboardStats {
  totalEmployees: number
  activeEmployees: number
  suspendedEmployees: number
  recentExams: number
  pendingApprovals: number
}

interface RecentActivity {
  id: string
  type: 'exam' | 'approval' | 'login'
  title: string
  description: string
  timestamp: string
  status: 'completed' | 'pending' | 'failed'
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalEmployees: 0,
    activeEmployees: 0,
    suspendedEmployees: 0,
    recentExams: 0,
    pendingApprovals: 0,
  })

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])

  useEffect(() => {
    // Fetch dashboard data
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token')
        if (!token) return

        // Fetch stats
        const statsResponse = await fetch('/api/dashboard/stats', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
        
        if (statsResponse.ok) {
          const statsData = await statsResponse.json()
          setStats(statsData)
        }

        // Fetch recent activity
        const activityResponse = await fetch('/api/dashboard/activity', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
        
        if (activityResponse.ok) {
          const activityData = await activityResponse.json()
          setRecentActivity(activityData)
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
      }
    }

    fetchDashboardData()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border border-green-500/30'
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
      case 'failed':
        return 'bg-red-500/20 text-red-400 border border-red-500/30'
      default:
        return 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Willkommen zurück! Hier ist eine Übersicht über das System.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">Mitarbeiter</CardTitle>
            <Users className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{stats.totalEmployees}</div>
            <p className="text-xs text-gray-400">
              {stats.activeEmployees} aktiv, {stats.suspendedEmployees} suspendiert
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">Prüfungen</CardTitle>
            <ClipboardList className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{stats.recentExams}</div>
            <p className="text-xs text-gray-400">Letzte 30 Tage</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">Genehmigungen</CardTitle>
            <Clock className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{stats.pendingApprovals}</div>
            <p className="text-xs text-gray-400">Ausstehend</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">Aktivität</CardTitle>
            <TrendingUp className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">+12%</div>
            <p className="text-xs text-gray-400">Im Vergleich zu letztem Monat</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="glass-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Clock className="h-5 w-5 text-yellow-400" />
              Letzte Aktivitäten
            </CardTitle>
            <CardDescription className="text-gray-400">
              Kürzliche Ereignisse im System
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  Keine aktuellen Aktivitäten
                </div>
              ) : (
                recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 rounded-lg bg-white/5">
                    <div className="flex-shrink-0">
                      {activity.type === 'exam' && <BookOpen className="h-5 w-5 text-yellow-400" />}
                      {activity.type === 'approval' && <AlertCircle className="h-5 w-5 text-yellow-400" />}
                      {activity.type === 'login' && <CheckCircle className="h-5 w-5 text-yellow-400" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{activity.title}</p>
                      <p className="text-sm text-gray-400 truncate">{activity.description}</p>
                    </div>
                    <div className="flex-shrink-0 space-y-1">
                      <Badge className={getStatusColor(activity.status)}>
                        {activity.status === 'completed' && 'Abgeschlossen'}
                        {activity.status === 'pending' && 'Ausstehend'}
                        {activity.status === 'failed' && 'Fehlgeschlagen'}
                      </Badge>
                      <p className="text-xs text-gray-500">{formatDateTime(activity.timestamp)}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-white">Schnellaktionen</CardTitle>
            <CardDescription className="text-gray-400">
              Häufig genutzte Funktionen
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full gold-button justify-start">
              <Plus className="h-4 w-4 mr-2" />
              Mitarbeiter hinzufügen
            </Button>
            <Button variant="outline" className="w-full border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10">
              <ClipboardList className="h-4 w-4 mr-2" />
              Prüfung erstellen
            </Button>
            <Button variant="outline" className="w-full border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10">
              <Users className="h-4 w-4 mr-2" />
              Mitarbeiterliste
            </Button>
            <Button variant="outline" className="w-full border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10">
              <BookOpen className="h-4 w-4 mr-2" />
              Prüfungen anzeigen
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
