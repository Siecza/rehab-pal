import { Router } from 'express'
import {
  addEntryMessageController,
  getCurrentEntrySessionController,
  getEntriesController,
  getEntryByDateController,
  updateEntrySessionController,
} from '../controllers/entryController'

const router = Router()

router.get('/current', getCurrentEntrySessionController)
router.get('/', getEntriesController)
router.get('/by-date/:date', getEntryByDateController)
router.post('/:id/messages', addEntryMessageController)
router.put('/:id', updateEntrySessionController)

export default router