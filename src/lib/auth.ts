import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'
import type { NextRequest } from 'next/server'
import { prisma } from './prisma'
import { Role } from '@prisma/client'

export const AUTH_COOKIE = 'token'
export const TOKEN_MAX_AGE = 60 * 60 * 24 * 7

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw new Error('JWT_SECRET ist nicht gesetzt')
  }
  return secret
}

export interface JWTPayload {
  userId: string
  email: string
  role: Role
  name: string
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: TOKEN_MAX_AGE })
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, getJwtSecret()) as JWTPayload
  } catch {
    return null
  }
}

export async function authenticateUser(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  })

  if (!user || !await verifyPassword(password, user.password)) {
    return null
  }

  return user
}

export async function getUserFromToken(token: string) {
  const payload = verifyToken(token)
  if (!payload) return null

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      rank: true,
      department: true,
      status: true,
    },
  })

  if (!user || user.status !== 'ACTIVE') return null
  return user
}

export async function getCurrentUser() {
  const token = cookies().get(AUTH_COOKIE)?.value
  if (!token) return null
  return getUserFromToken(token)
}

export async function getUserFromRequest(request: NextRequest) {
  const header = request.headers.get('authorization')
  const token = header?.startsWith('Bearer ')
    ? header.slice('Bearer '.length)
    : request.cookies.get(AUTH_COOKIE)?.value
  if (!token) return null
  return getUserFromToken(token)
}
