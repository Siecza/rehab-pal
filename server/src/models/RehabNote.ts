import mongoose, {
    Schema,
    type InferSchemaType,
    type HydratedDocument,
    type Model,
  } from 'mongoose'
  
  const rehabNoteSchema = new Schema(
    {
      userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,
      },
      authorId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
      authorName: {
        type: String,
        required: true,
        trim: true,
      },
      note: {
        type: String,
        required: true,
        trim: true,
      },
    },
    {
      timestamps: true,
    }
  )
  
  export type RehabNote = InferSchemaType<typeof rehabNoteSchema>
  export type RehabNoteDocument = HydratedDocument<RehabNote>
  type RehabNoteModelType = Model<RehabNote>
  
  export const RehabNoteModel =
    (mongoose.models.RehabNote as RehabNoteModelType) ||
    mongoose.model<RehabNote>('RehabNote', rehabNoteSchema)