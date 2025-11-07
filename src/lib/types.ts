export type UserRole = 'citizen' | 'admin'

export type Gender = 'male' | 'female'

export type MaritalStatus = 'single' | 'married' | 'divorced'

export type EducationLevel = 'primary' | 'secondary' | 'high-school' | 'bachelors' | 'masters' | 'doctorate'

export type EmploymentStatus = 'full-time' | 'part-time' | 'unemployed' | 'homemaker' | 'student'

export type Neighborhood = 'Atatürk Mah.' | 'Cumhuriyet Mah.' | 'Gençlik Mah.'

export interface User {
  id: string
  email: string
  password: string
  firstName: string
  lastName: string
  gender: Gender
  birthDate: string
  maritalStatus: MaritalStatus
  hasChildren: boolean
  childrenCount?: number
  education: EducationLevel
  employment: EmploymentStatus
  householdIncome: number
  neighborhood: Neighborhood
  role: UserRole
  createdAt: string
}

export interface Proposal {
  id: string
  title: string
  summary: string
  description: string
  imageUrl?: string
  documentUrl?: string
  votingStartDate: string
  votingEndDate: string
  status: 'upcoming' | 'active' | 'completed'
  createdAt: string
  createdBy: string
}

export interface Vote {
  id: string
  proposalId: string
  userId: string
  vote: 'yes' | 'no'
  createdAt: string
}

export interface Comment {
  id: string
  proposalId: string
  userId: string
  content: string
  parentId?: string
  createdAt: string
}

export interface CommentReaction {
  id: string
  commentId: string
  userId: string
  type: 'like' | 'dislike'
  createdAt: string
}

export interface VoteResults {
  yes: number
  no: number
  total: number
}
