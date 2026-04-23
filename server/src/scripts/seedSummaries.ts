import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { UserModel } from '../models/User'
import { SummaryModel } from '../models/Summary'

dotenv.config()

const MONGO_URI = process.env.MONGO_URI

if (!MONGO_URI) {
  throw new Error('MONGO_URI missing')
}

async function seedSummaries() {
  await mongoose.connect(MONGO_URI!)
  console.log('Connected to MongoDB')

  const [bartek, paul, emma, james, alex] = await Promise.all([
    UserModel.findOne({ email: 'bartek@example.com' }),
    UserModel.findOne({ email: 'paul@example.com' }),
    UserModel.findOne({ email: 'emma@example.com' }),
    UserModel.findOne({ email: 'james@example.com' }),
    UserModel.findOne({ email: 'alex@example.com' }),
  ])

  if (!bartek || !paul || !emma || !james || !alex) {
    throw new Error('Required users not found. Seed users first.')
  }

  await SummaryModel.deleteMany({
    userId: { $in: [bartek._id, paul._id, emma._id] },
  })

  await SummaryModel.insertMany([
    {
      userId: bartek._id,
      generatedByUserId: bartek._id,
      title: 'Summary Output',
      dateFrom: '2026-04-10',
      dateTo: '2026-04-13',
      createdAt: new Date('2026-04-13T18:00:00.000Z'),
      updatedAt: new Date('2026-04-13T18:00:00.000Z'),
      summaryText:
        'Overview: The patient has shown fairly steady progress across the selected period, with mobility gradually improving while mild discomfort remains during higher-demand activities. Trend Snapshot: Daily movement appears to be improving, with mobility staying reasonably consistent and pain remaining manageable overall. Main Issues: Some discomfort is still being reported during more demanding activities such as stairs. Suggested Physio Discussion: Review discomfort during stairs, discuss pacing during more demanding tasks, and confirm whether stiffness is reducing through the week.',
    },
    {
      userId: bartek._id,
      generatedByUserId: james._id,
      title: 'Client Summary Output',
      dateFrom: '2026-04-14',
      dateTo: '2026-04-15',
      createdAt: new Date('2026-04-15T17:30:00.000Z'),
      updatedAt: new Date('2026-04-15T17:30:00.000Z'),
      summaryText:
        'Overview: The patient has continued to improve over this short period, with better confidence and stable mobility despite a slight rise in fatigue on one day. Trend Snapshot: Mobility and confidence remain positive overall, while fatigue appears slightly more variable. Main Issues: Fatigue increased slightly on the later day, although pain did not significantly worsen. Suggested Physio Discussion: Check how activity levels affected fatigue, review recovery pacing, and confirm whether confidence remains strong during day-to-day tasks.',
    },
    {
      userId: paul._id,
      generatedByUserId: james._id,
      title: 'Client Summary Output',
      dateFrom: '2026-04-14',
      dateTo: '2026-04-15',
      createdAt: new Date('2026-04-15T16:45:00.000Z'),
      updatedAt: new Date('2026-04-15T16:45:00.000Z'),
      summaryText:
        'Overview: The patient appears to be progressing gradually, with lower swelling, smoother walking, and improved tolerance to movement. Trend Snapshot: Pain and fatigue both appear slightly improved while mobility is trending upward. Main Issues: Range of motion still appears somewhat limited, though symptoms remain manageable. Suggested Physio Discussion: Review range limitations, check swelling response after activity, and discuss whether walking confidence continues to improve.',
    },
    {
      userId: emma._id,
      generatedByUserId: alex._id,
      title: 'Client Summary Output',
      dateFrom: '2026-04-15',
      dateTo: '2026-04-15',
      createdAt: new Date('2026-04-15T18:10:00.000Z'),
      updatedAt: new Date('2026-04-15T18:10:00.000Z'),
      summaryText:
        'Overview: The patient is showing strong day-to-day function, with good ankle confidence and low symptom levels during walking. Trend Snapshot: Mobility and confidence are both high, while pain and fatigue remain low. Main Issues: No major issues were recorded in this short period. Suggested Physio Discussion: Confirm readiness for higher-level activity, review balance progression, and discuss any remaining ankle instability concerns.',
    },
  ])

  console.log('Summaries seeded successfully')
  await mongoose.disconnect()
}

void seedSummaries()