import { UserModel } from '../models/User'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'

dotenv.config()

const MONGO_URI = process.env.MONGO_URI

if (!MONGO_URI) {
  throw new Error('MONGO_URI missing')
}

const seedUsers = async () => {
  try {
    await mongoose.connect(MONGO_URI)
    console.log('Connected to MongoDB')

    await UserModel.deleteMany()
    console.log('Existing users cleared')

    const passwordHash = await bcrypt.hash('Password123!', 10)

    const [james, , alex] = await UserModel.create([
      {
        firstName: 'James',
        lastName: 'Smith',
        email: 'james@example.com',
        passwordHash,
        accountType: 'staff',
        roles: ['physio'],
        accountStatus: 'active',
      },
      {
        firstName: 'Sarah',
        lastName: 'Brown',
        email: 'sarah@example.com',
        passwordHash,
        accountType: 'staff',
        roles: ['admin'],
        accountStatus: 'active',
      },
      {
        firstName: 'Alex',
        lastName: 'Taylor',
        email: 'alex@example.com',
        passwordHash,
        accountType: 'staff',
        roles: ['physio', 'admin'],
        accountStatus: 'active',
      },
    ])

    await UserModel.create([
      {
        firstName: 'Daniel',
        lastName: 'Martin',
        email: 'daniel@example.com',
        passwordHash,
        accountType: 'patient',
        roles: ['patient'],
        accountStatus: 'active',
        injury: 'ACL tear',
        injuryDate: new Date('2026-01-10'),
        operationDate: new Date('2026-01-24'),
        phase: 'Strength and stability',
        affectedSide: 'left',
        recoveryStatus: 'active',
        physiotherapistId: james!._id,
      },
      {
        firstName: 'Paul',
        lastName: 'Miller',
        email: 'paul@example.com',
        passwordHash,
        accountType: 'patient',
        roles: ['patient'],
        accountStatus: 'active',
        injury: 'Meniscus repair',
        injuryDate: new Date('2026-02-05'),
        operationDate: new Date('2026-02-18'),
        phase: 'Range of motion',
        affectedSide: 'right',
        recoveryStatus: 'active',
        physiotherapistId: james!._id,
      },
      {
        firstName: 'Emma',
        lastName: 'Wilson',
        email: 'emma@example.com',
        passwordHash,
        accountType: 'patient',
        roles: ['patient'],
        accountStatus: 'active',
        injury: 'Ankle ligament sprain',
        injuryDate: new Date('2026-03-02'),
        operationDate: null,
        phase: 'Return to activity',
        affectedSide: 'right',
        recoveryStatus: 'active',
        physiotherapistId: alex!._id,
      },
    ])

    console.log('Users seeded successfully')
  } catch (error) {
    console.error('Seeding error:', error)
    throw error
  } finally {
    await mongoose.disconnect()
    console.log('Disconnected from MongoDB')
  }
}

void seedUsers()