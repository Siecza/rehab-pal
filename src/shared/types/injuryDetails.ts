export type InjuryDetails = {
    id: string
    userId: string
    injury: string
    injuryDate: string
    operationDate: string | null
    noOperation: boolean
    physiotherapistUserId: string
    phase: string
    affectedSide: string
    recoveryStatus: string
  }