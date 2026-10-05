import { PrismaClient, QuestionType, Role, UserStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@hrd.de' },
    update: {},
    create: {
      email: 'admin@hrd.de',
      password: adminPassword,
      name: 'Admin User',
      gender: 'Männlich',
      badgeNumber: 'ADMIN001',
      rank: 'Admin',
      department: 'HRD',
      phone: '+49 123 456789',
      discordId: 'admin#1234',
      role: Role.ADMIN,
      status: UserStatus.ACTIVE,
    },
  })

  // Create HRD user
  const hrdPassword = await bcrypt.hash('hrd123', 10)
  await prisma.user.upsert({
    where: { email: 'hrd@hrd.de' },
    update: {},
    create: {
      email: 'hrd@hrd.de',
      password: hrdPassword,
      name: 'HRD Manager',
      gender: 'Weiblich',
      badgeNumber: 'HRD001',
      rank: 'HRD Leitung',
      department: 'HRD',
      phone: '+49 123 456788',
      discordId: 'hrd#1234',
      role: Role.HRD,
      status: UserStatus.ACTIVE,
    },
  })

  // Create sample employees
  const employees = [
    {
      email: 'max.mustermann@polizei.de',
      name: 'Max Mustermann',
      gender: 'Männlich',
      badgeNumber: 'POL001',
      rank: 'Kommissar',
      department: 'Kriminaldauerdienst',
      phone: '+49 123 456787',
      discordId: 'max#1234',
      role: Role.EMPLOYEE,
      status: UserStatus.ACTIVE,
    },
    {
      email: 'erika.mustermann@polizei.de',
      name: 'Erika Mustermann',
      gender: 'Weiblich',
      badgeNumber: 'POL002',
      rank: 'Kommissarin',
      department: 'Schutzpolizei',
      phone: '+49 123 456786',
      discordId: 'erika#1234',
      role: Role.EMPLOYEE,
      status: UserStatus.ACTIVE,
    },
    {
      email: 'john.doe@polizei.de',
      name: 'John Doe',
      gender: 'Männlich',
      badgeNumber: 'POL003',
      rank: 'Polizeimeister',
      department: 'Verkehrsdienst',
      phone: '+49 123 456785',
      discordId: 'john#1234',
      role: Role.EMPLOYEE,
      status: UserStatus.SUSPENDED,
    },
  ]

  for (const emp of employees) {
    const password = await bcrypt.hash('password123', 10)
    await prisma.user.upsert({
      where: { email: emp.email },
      update: {},
      create: {
        ...emp,
        password,
      },
    })
  }

  // Create sample exam
  const examTitle = 'Grundlagen der Polizeiarbeit'
  const existingExam = await prisma.exam.findFirst({ where: { title: examTitle } })
  if (existingExam) {
    console.log('Database already seeded.')
    return
  }

  await prisma.exam.create({
    data: {
      title: examTitle,
      description: 'Grundlegende Kenntnisse über Polizeiprozedere und Gesetze',
      createdBy: admin.id,
      questions: {
        create: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: 'Was ist die oberste Priorität bei einem Polizeieinsatz?',
            options: [
              'Eigene Sicherheit',
              'Sicherheit der Bürger',
              'Schutz von Eigentum',
              'Schnelle Verhaftung'
            ],
            correctAnswer: 'Eigene Sicherheit',
            points: 1,
          },
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: 'Welches Gesetz regelt die Aufgaben der Polizei?',
            options: [
              'StGB',
              'BGB',
              'PolG',
              'StPO'
            ],
            correctAnswer: 'PolG',
            points: 1,
          },
          {
            type: QuestionType.TEXT,
            question: 'Beschreiben Sie kurz das Prinzip der Verhältnismäßigkeit.',
            correctAnswer: 'Die Maßnahme muss geeignet, erforderlich und angemessen sein.',
            points: 2,
          },
        ],
      },
    },
  })

  console.log('Database seeded successfully!')
  console.log('Admin login: admin@hrd.de / admin123')
  console.log('HRD login: hrd@hrd.de / hrd123')
  console.log('Employee login: max.mustermann@polizei.de / password123')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
