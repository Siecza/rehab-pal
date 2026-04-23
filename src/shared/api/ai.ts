import { API_BASE_URL } from "../constants/apiConstants"

type AiEntryReplyResponse = {
    data?: {
      reply: string
      extracted: {
        painLevel: number | null
        fatigue: number | null
        mobility: number | null
        confidence: number | null
        notes: string | null
      }
      hasEnoughInformation: boolean
    }
    message?: string
  }
  
  export const getEntryAiReply = async (messages: string[]) => {
    const res = await fetch(`${API_BASE_URL}/api/ai/entry-reply`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages,
      }),
    })
  
    const data: AiEntryReplyResponse = await res.json()
  
    if (!res.ok || !data.data) {
      throw new Error(data.message || 'Failed to get AI reply')
    }
  
    return data.data
  }