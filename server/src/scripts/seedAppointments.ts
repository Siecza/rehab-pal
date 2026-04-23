import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { AppointmentModel } from '../models/Appointment'
import { UserModel } from '../models/User'

dotenv.config()

const MONGO_URI = process.env.MONGO_URI

if (!MONGO_URI) {
  throw new Error('MONGO_URI missing')
}

const seedAppointments = async () => {
  try {
    await mongoose.connect(MONGO_URI)
    console.log('Connected to MongoDB')

    await AppointmentModel.deleteMany()
    console.log('Existing appointments cleared')

    const [bartek, paul, emma, james, sarah, alex] = await Promise.all([
      UserModel.findOne({ email: 'bartek@example.com' }),
      UserModel.findOne({ email: 'paul@example.com' }),
      UserModel.findOne({ email: 'emma@example.com' }),
      UserModel.findOne({ email: 'james@example.com' }),
      UserModel.findOne({ email: 'sarah@example.com' }),
      UserModel.findOne({ email: 'alex@example.com' }),
    ])

    if (!bartek || !paul || !emma || !james || !sarah || !alex) {
      throw new Error('Required seed users not found. Seed users first.')
    }

    await AppointmentModel.create([
      {
        patientId: bartek._id,
        physiotherapistId: james._id,
        date: '2026-04-16',
        time: '10:00',
        durationMinutes: 60,
        type: 'Follow-up',
        status: 'upcoming',
        notes: 'Review mobility progress and swelling.',
        createdByUserId: sarah._id,
      },
      {
        patientId: paul._id,
        physiotherapistId: james._id,
        date: '2026-04-16',
        time: '11:15',
        durationMinutes: 45,
        type: 'Range of Motion Review',
        status: 'upcoming',
        notes: 'Check knee bend and extension tolerance.',
        createdByUserId: james._id,
      },
      {
        patientId: emma._id,
        physiotherapistId: alex._id,
        date: '2026-04-16',
        time: '14:00',
        durationMinutes: 45,
        type: 'Return to Activity Check',
        status: 'upcoming',
        notes: 'Discuss progress with walking and balance tasks.',
        createdByUserId: alex._id,
      },
      {
        patientId: bartek._id,
        physiotherapistId: james._id,
        date: '2026-04-10',
        time: '14:30',
        durationMinutes: 60,
        type: 'Strength Session',
        status: 'completed',
        notes: 'Focus on quad control and single leg stability.',
        createdByUserId: james._id,
      },
      {
        patientId: bartek._id,
        physiotherapistId: james._id,
        date: '2026-04-22',
        time: '09:15',
        durationMinutes: 45,
        type: 'Progress Review',
        status: 'rescheduled',
        notes: 'Moved from previous date due to clinic change.',
        createdByUserId: alex._id,
      },
      {
        patientId: paul._id,
        physiotherapistId: james._id,
        date: '2026-04-20',
        time: '13:30',
        durationMinutes: 45,
        type: 'Meniscus Review',
        status: 'upcoming',
        notes: 'Check ROM progression and discomfort after walking.',
        createdByUserId: sarah._id,
      },
      {
        patientId: emma._id,
        physiotherapistId: alex._id,
        date: '2026-04-23',
        time: '15:00',
        durationMinutes: 30,
        type: 'Ankle Progress Check',
        status: 'rescheduled',
        notes: 'Rescheduled due to clinic room availability.',
        createdByUserId: alex._id,
      },
      {
        patientId: bartek._id,
        physiotherapistId: james._id,
        date: '2026-03-28',
        time: '11:00',
        durationMinutes: 60,
        type: 'Assessment',
        status: 'cancelled',
        notes: 'Cancelled by clinic.',
        createdByUserId: sarah._id,
      },
    ])


    console.log('Appointments seeded successfully')
  } catch (error) {
    console.error('Seeding error:', error)
    throw error
  } finally {
    await mongoose.disconnect()
    console.log('Disconnected from MongoDB')
  }
}

void seedAppointments()