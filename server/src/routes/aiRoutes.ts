import { Router } from 'express'
import { getEntryAiReplyController } from '../controllers/aiController'

const router = Router()

router.post('/entry-reply', getEntryAiReplyController)

export default router