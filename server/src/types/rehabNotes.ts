export type RehabNoteResponse = {
    _id: string;
    userId: string;
    authorId: string;
    authorName: string;
    note: string;
    createdAt: string;
    updatedAt: string;
  };
  
  export type CreateRehabNoteInput = {
    userId: string;
    authorId: string;
    authorName: string;
    note: string;
  };