// ============================================================
// Brand Strategy: shared types
// ============================================================

export type QuestionType = 'text' | 'textarea' | 'checkbox' | 'scale' | 'schedule' | 'url'

export type Question = {
  id: string
  label: string
  type: QuestionType
  required?: boolean
  hint?: string
  placeholder?: string
  options?: string[]
  // checkbox only: max number of selections (e.g. "Select your top 3")
  maxSelect?: number
  // checkbox only: adds a text box when "Other" is checked. Stored at `${id}_other`
  allowOther?: boolean
  // schedule only: labeled sub-fields
  fields?: { key: string; label: string }[]
  // scale only
  min?: number
  max?: number
  minLabel?: string
  maxLabel?: string
}

export type QuestionSection = {
  key: string
  num: string
  title: string
  // Word in the title rendered in tiffany (must appear in title)
  highlight?: string
  prompt: string
  reminder: string
  values: string[]
  questions: Question[]
}

export type AnswerValue = string | string[] | number | Record<string, string> | null

export type Answers = Record<string, AnswerValue>

export type QuestionnaireStatus = 'draft' | 'sent' | 'in_progress' | 'submitted'
export type StrategyStatus = 'draft' | 'in_review' | 'final'

export type BrandQuestionnaire = {
  id: string
  client_name: string
  client_email: string | null
  template: string
  token: string
  status: QuestionnaireStatus
  prefilled: Answers
  answers: Answers
  submitted_answers: Answers | null
  progress: number
  current_section: number
  sent_at: string | null
  first_opened_at: string | null
  last_saved_at: string | null
  submitted_at: string | null
  created_at: string
  updated_at: string
}

// ---------- Strategy sections ----------

export type SectionKind = 'text' | 'palette' | 'moodboard' | 'keywords' | 'pillars' | 'roadmap'

export type PaletteColor = {
  id: string
  name: string
  hex: string
  role: string
  usage: string
}

export type MoodImage = {
  id: string
  path: string // storage path in the brand-strategy bucket
  caption: string
  url?: string // signed URL, added at read time, never stored
}

export type Pillar = {
  id: string
  title: string
  description: string
  examples: string
}

export type Roadmap = {
  d30: string
  d60: string
  d90: string
}

export type StrategySection = {
  id: string
  key: string // template key, or "custom-..." for sections Ciara J. adds
  title: string
  kind: SectionKind
  visible: boolean // hidden sections never appear in the blueprint
  body: string // free text. Blank lines = paragraphs, lines starting "- " = bullets
  colors?: PaletteColor[]
  images?: MoodImage[]
  links?: string // one link per line (Pinterest boards, etc.)
  keywords?: string[]
  pillars?: Pillar[]
  roadmap?: Roadmap
}

export type Insights = {
  platform_notes?: string
  age_ranges?: string
  gender_split?: string
  top_locations?: string
  active_times?: string
  top_content?: string
  follower_counts?: string
  other_notes?: string
  screenshots?: MoodImage[]
}

export type BrandStrategy = {
  id: string
  questionnaire_id: string
  status: StrategyStatus
  title: string | null
  sections: StrategySection[]
  insights: Insights
  share_token: string | null
  published_at: string | null
  created_at: string
  updated_at: string
}
