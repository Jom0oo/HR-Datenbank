import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export function formatDateTime(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'ACTIVE':
      return 'status-active'
    case 'SUSPENDED':
      return 'status-suspended'
    case 'INACTIVE':
    case 'TERMINATED':
      return 'status-terminated'
    default:
      return 'status-active'
  }
}

export function getStatusText(status: string): string {
  switch (status) {
    case 'ACTIVE':
      return 'Aktiv'
    case 'SUSPENDED':
      return 'Suspendiert'
    case 'INACTIVE':
      return 'Inaktiv'
    case 'TERMINATED':
      return 'Gekündigt'
    default:
      return status
  }
}

export function getRoleText(role: string): string {
  switch (role) {
    case 'ADMIN':
      return 'Admin'
    case 'HRD':
      return 'HRD'
    case 'EMPLOYEE':
      return 'Mitarbeiter'
    default:
      return role
  }
}
