'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  BookOpen,
  FileText,
  HelpCircle,
  ArrowRightLeft,
  LogOut,
  Menu,
  X,
} from 'lucide-react'

interface SidebarProps {
  user: {
    id: string
    name: string
    role: string
    rank: string
    department: string
  }
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'HRD', 'EMPLOYEE'] },
  { name: 'Mitarbeiterliste', href: '/dashboard/employees', icon: Users, roles: ['ADMIN', 'HRD'] },
  { name: 'Prüfungen', href: '/dashboard/exams', icon: ClipboardList, roles: ['ADMIN', 'HRD', 'EMPLOYEE'] },
  { name: 'Sanktionskatalog', href: '/dashboard/sanctions', icon: BookOpen, roles: ['ADMIN', 'HRD'] },
  { name: 'Richtlinien', href: '/dashboard/guidelines', icon: FileText, roles: ['ADMIN', 'HRD', 'EMPLOYEE'] },
  { name: 'Bewerbungsleitfaden', href: '/dashboard/application-guide', icon: HelpCircle, roles: ['ADMIN', 'HRD', 'EMPLOYEE'] },
  { name: 'Orgwechsel', href: '/dashboard/transfer', icon: ArrowRightLeft, roles: ['ADMIN', 'HRD'] },
]

export default function Sidebar({ user }: SidebarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    localStorage.removeItem('token')
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  const filteredNavigation = navigation.filter(item => 
    item.roles.includes(user.role)
  )

  const SidebarContent = () => (
    <div className="flex flex-col h-full glass-card border-r border-white/10">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-yellow-400">HRD Dashboard</h1>
            <p className="text-xs text-gray-400">Personalverwaltung</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-yellow-400">
              {user.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user.name}</p>
            <p className="text-xs text-gray-400 truncate">{user.rank}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {filteredNavigation.map((item) => {
          const isActive =
            item.href === '/dashboard'
              ? pathname === item.href
              : pathname.startsWith(item.href)
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/5"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Abmelden
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          variant="outline"
          size="icon"
          className="glass-card border-yellow-500/30 text-yellow-400"
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="relative flex flex-col w-64">
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  )
}
