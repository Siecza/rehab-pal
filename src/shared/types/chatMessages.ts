export type ChatMessage = {
  id: string
  sender: 'assistant' | 'user'
  text: string
  time: string
}

export type EntryConversation = {
  id: string
  userId: string
  date: string
  messages: ChatMessage[]
}