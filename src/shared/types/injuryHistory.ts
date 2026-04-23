export type InjuryHistoryItem = {
    id: string
    userId: string
    title: string
    injuryDate: string
    status: string
    notes: string
  }

  export type InjuryHistoryNote = {
    _id: string
    userId: string
    authorId: string
    authorName: string
    note: string
    createdAt: string
    updatedAt: string
  }
  
  export type RehabNotesResponse = {
    data?: InjuryHistoryNote[]
    message?: string
  }
  export type CreateRehabNoteResponse = {
    data?: InjuryHistoryNote
    message?: string
  }