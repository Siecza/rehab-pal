import { createRehabNote, findRehabNotesByUserId } from "../dataAccess/rehabNotesRepository";
import { CreateRehabNoteInput } from "../types/rehabNotes";

  
  export const getRehabNotesByUserId = async (userId: string) => {
    return findRehabNotesByUserId(userId);
  };
  
  export const addRehabNote = async (input: CreateRehabNoteInput) => {
    return createRehabNote(input);
  };