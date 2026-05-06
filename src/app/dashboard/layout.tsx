import { redirect } from 'next/navigation'
import { getUserFromToken } from '@/lib/auth'
import Sidebar from '@/components/dashboard/sidebar'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Check authentication
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  
  if (!token) {
    redirect('/login')
  }

  const user = await getUserFromToken(token)
  
  if (!user) {
    redirect('/login')
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Sidebar user={user} />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
