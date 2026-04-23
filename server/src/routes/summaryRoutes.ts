import { Router } from 'express'
import {
  createSummaryController,
  generateSummaryController,
  getSummariesController,
} from '../controllers/summaryController'

const router = Router()

router.get('/', getSummariesController)
router.post('/', createSummaryController)
router.post('/generate', generateSummaryController)

export default router