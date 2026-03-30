export type PricingModel = 'free' | 'freemium' | 'paid'

export type Category =
  | 'Text-to-Video'
  | 'Image-to-Video'
  | 'Avatar/Presenter'
  | 'Video Editing'
  | 'Video Enhancement'
  | 'Content Repurposing'
  | 'AI Voiceover'
  | 'VFX'

export type ViewId = 'overview' | 'comparison' | 'headtohead' | 'analytics'

export type SortField = 'name' | 'rating' | 'monthlyActiveUsers' | 'releaseYear'
export type SortDirection = 'asc' | 'desc'

export interface RadarScores {
  outputQuality: number
  easeOfUse: number
  youtubeSuitability: number
  generationSpeed: number
  pricingValue: number
}

export interface AITool {
  id: string
  name: string
  logoUrl: string
  category: Category
  pricingModel: PricingModel
  monthlyActiveUsers: number
  rating: number
  releaseYear: number
  company: string
  description: string
  keyFeatures: string[]
  apiAvailable: boolean
  useCases: string[]
  websiteUrl: string
  radarScores: RadarScores
}

export interface FilterState {
  search: string
  categories: Category[]
  pricingModels: PricingModel[]
  useCases: string[]
  apiOnly: boolean
}

export interface SortState {
  field: SortField
  direction: SortDirection
}

export interface TableColumn {
  key: string
  label: string
  visible: boolean
  sortable: boolean
}
