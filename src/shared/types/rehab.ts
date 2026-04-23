export type RehabFormValues = {
  injury: string
  injuryDate: Date | null
  operationDate: Date | null
  noOperation: boolean
  physiotherapist: string
  phase: string
  affectedSide: 'left' | 'right' | null
  noAffectedSide: boolean
}