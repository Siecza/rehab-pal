export type ApiSummary = {
  id: string
  userId: string
  generatedByUserId: string | null
  generatedByUserName: string | null
  title: string
  dateFrom: string
  dateTo: string
  createdAt: string
  summaryText: string
  overview: string
  trendSnapshot: string
  mainIssues: string
  functionalProgress: string
  responseToActivity: string
  exerciseAdherence: string
  discussionPoints: string
}

export type GeneratedSummaryAiResult = {
  summaryText: string
  overview: string
  trendSnapshot: string
  mainIssues: string
  functionalProgress: string
  responseToActivity: string
  exerciseAdherence: string
  discussionPoints: string
}