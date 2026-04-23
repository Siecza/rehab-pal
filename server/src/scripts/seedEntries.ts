import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { UserModel } from '../models/User'
import { EntryModel } from '../models/Entry'

dotenv.config()

const MONGO_URI = process.env.MONGO_URI

if (!MONGO_URI) {
  throw new Error('MONGO_URI missing')
}

async function seedEntries() {
  await mongoose.connect(MONGO_URI!)
  console.log('Connected to MongoDB')

  await EntryModel.deleteMany()
  console.log('Existing entries cleared')

  const [bartek, paul, emma] = await Promise.all([
    UserModel.findOne({ email: 'bartek@example.com' }),
    UserModel.findOne({ email: 'paul@example.com' }),
    UserModel.findOne({ email: 'emma@example.com' }),
  ])

  if (!bartek || !paul || !emma) {
    throw new Error('Required users not found. Seed users first.')
  }

  await EntryModel.deleteMany({
    userId: { $in: [bartek._id, paul._id, emma._id] },
  })

  await EntryModel.insertMany([
    {
      userId: bartek._id,
      entryDate: '2026-04-10',
      status: 'completed',
      messages: [
        {
          sender: 'assistant',
          text: 'How are you feeling today?',
          createdAt: new Date('2026-04-10T08:55:00.000Z'),
        },
        {
          sender: 'user',
          text: 'Knee felt okay in the morning but stairs were still uncomfortable.',
          createdAt: new Date('2026-04-10T08:56:00.000Z'),
        },
      ],
      painLevel: 5,
      fatigue: 4,
      mobility: 5,
      confidence: 5,
      notes: 'Stairs still causing discomfort.',
    },
    {
      userId: bartek._id,
      entryDate: '2026-04-11',
      status: 'completed',
      messages: [
        {
          sender: 'assistant',
          text: 'How are you feeling today?',
          createdAt: new Date('2026-04-11T09:00:00.000Z'),
        },
        {
          sender: 'user',
          text: 'Better than yesterday. Walking was easier and pain was lower.',
          createdAt: new Date('2026-04-11T09:01:00.000Z'),
        },
      ],
      painLevel: 4,
      fatigue: 3,
      mobility: 6,
      confidence: 6,
      notes: 'Walking easier, lower pain.',
    },
    {
      userId: bartek._id,
      entryDate: '2026-04-12',
      status: 'completed',
      messages: [
        {
          sender: 'assistant',
          text: 'How are you feeling today?',
          createdAt: new Date('2026-04-12T09:00:00.000Z'),
        },
        {
          sender: 'user',
          text: 'Slight stiffness again in the morning, but settled after movement.',
          createdAt: new Date('2026-04-12T09:02:00.000Z'),
        },
      ],
      painLevel: 4,
      fatigue: 3,
      mobility: 6,
      confidence: 6,
      notes: 'Morning stiffness settled after movement.',
    },
    {
      userId: bartek._id,
      entryDate: '2026-04-13',
      status: 'completed',
      messages: [
        {
          sender: 'assistant',
          text: 'How are you feeling today?',
          createdAt: new Date('2026-04-13T09:00:00.000Z'),
        },
        {
          sender: 'user',
          text: 'Knee felt a bit stiff in the morning but better after walking.',
          createdAt: new Date('2026-04-13T09:01:00.000Z'),
        },
        {
          sender: 'assistant',
          text: 'Thanks — did pain increase after activity today?',
          createdAt: new Date('2026-04-13T09:01:20.000Z'),
        },
        {
          sender: 'user',
          text: 'A little after stairs, but nothing too bad.',
          createdAt: new Date('2026-04-13T09:02:00.000Z'),
        },
      ],
      painLevel: 4,
      fatigue: 3,
      mobility: 6,
      confidence: 6,
      notes: 'Morning stiffness, mild discomfort after stairs.',
    },
    {
      userId: bartek._id,
      entryDate: '2026-04-14',
      status: 'completed',
      messages: [
        {
          sender: 'assistant',
          text: 'How are you feeling today?',
          createdAt: new Date('2026-04-14T09:00:00.000Z'),
        },
        {
          sender: 'user',
          text: 'Felt more confident today and walking was easier.',
          createdAt: new Date('2026-04-14T09:01:00.000Z'),
        },
      ],
      painLevel: 3,
      fatigue: 3,
      mobility: 7,
      confidence: 7,
      notes: 'Improved walking confidence and reduced discomfort.',
    },
    {
      userId: bartek._id,
      entryDate: '2026-04-15',
      status: 'completed',
      messages: [
        {
          sender: 'assistant',
          text: 'How are you feeling today?',
          createdAt: new Date('2026-04-15T09:00:00.000Z'),
        },
        {
          sender: 'user',
          text: 'Bit more tired today, but mobility still decent.',
          createdAt: new Date('2026-04-15T09:01:00.000Z'),
        },
      ],
      painLevel: 4,
      fatigue: 5,
      mobility: 6,
      confidence: 6,
      notes: 'Slight increase in fatigue, no major pain change.',
    },

    {
      userId: paul._id,
      entryDate: '2026-04-14',
      status: 'completed',
      messages: [
        {
          sender: 'assistant',
          text: 'How are you feeling today?',
          createdAt: new Date('2026-04-14T08:40:00.000Z'),
        },
        {
          sender: 'user',
          text: 'Range feels a bit limited but pain is manageable.',
          createdAt: new Date('2026-04-14T08:41:00.000Z'),
        },
      ],
      painLevel: 4,
      fatigue: 4,
      mobility: 5,
      confidence: 5,
      notes: 'Range limited, pain manageable.',
    },
    {
      userId: paul._id,
      entryDate: '2026-04-15',
      status: 'completed',
      messages: [
        {
          sender: 'assistant',
          text: 'How are you feeling today?',
          createdAt: new Date('2026-04-15T08:45:00.000Z'),
        },
        {
          sender: 'user',
          text: 'Walking felt smoother and swelling was lower.',
          createdAt: new Date('2026-04-15T08:46:00.000Z'),
        },
      ],
      painLevel: 3,
      fatigue: 3,
      mobility: 6,
      confidence: 6,
      notes: 'Less swelling, smoother walking.',
    },
    {
      userId: emma._id,
      entryDate: '2026-04-15',
      status: 'completed',
      messages: [
        {
          sender: 'assistant',
          text: 'How are you feeling today?',
          createdAt: new Date('2026-04-15T10:00:00.000Z'),
        },
        {
          sender: 'user',
          text: 'Ankle felt strong today, especially during walking outside.',
          createdAt: new Date('2026-04-15T10:01:00.000Z'),
        },
      ],
      painLevel: 2,
      fatigue: 2,
      mobility: 8,
      confidence: 8,
      notes: 'Good ankle strength during walking.',
    },
  ])

  console.log('Entries seeded successfully')
  await mongoose.disconnect()
}

void seedEntries()