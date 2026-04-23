export type RehabPlanExercise = {
  id: string
  name: string
  detail: string
  completed: boolean
}

export type RehabPlanSection = {
  id: string
  title: string
  description: string
  frequency: string
  exercises: RehabPlanExercise[]
}

export type RehabPhase = {
  label: string
  status: 'completed' | 'current' | 'upcoming'
  description: string
}

export type RehabMilestone = {
  label: string
  status: 'complete' | 'in-progress' | 'upcoming'
}

export type WeeklyGoal = {
  id: string
  label: string
  completed: boolean
}

export type RehabPlan = {
  id: string
  userId: string
  physioUserId: string
  overview: {
    currentPhase: string
    recoveryWeek: string
    nextReview: string
    description: string
  }
  currentGoals: string[]
  phases: RehabPhase[]
  planSections: RehabPlanSection[]
  restrictions: string[]
  milestones: RehabMilestone[]
  weeklyGoals: WeeklyGoal[]
  physioNotes: string
}