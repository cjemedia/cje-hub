// ============================================================
// Brand Strategy questionnaire content
//
// Section reminders + "Be ___" values follow the Brand Is YOU
// guide map. Lines marked NEW COPY were written for this build
// and should be reviewed/replaced by Ciara J. before first send.
// ============================================================

import type { Answers, AnswerValue, Question, QuestionSection } from './types'

const realEstateSections: QuestionSection[] = [
  {
    key: 'about',
    num: '01',
    title: 'About You',
    highlight: 'You',
    prompt: 'Start with you. The more I know about the person behind the business, the more your strategy will sound like you.', // NEW COPY
    reminder: 'Your story is your superpower. Only you have lived it.',
    values: ['Be honest', 'Be specific', 'Be human', 'Be brave'],
    questions: [
      { id: 'full_name', label: 'Full Name', type: 'text', required: true },
      { id: 'brand_name', label: 'Business / Brand Name', type: 'text' },
      { id: 'instagram', label: 'Instagram Handle', type: 'text', placeholder: '@' },
      { id: 'tiktok', label: 'TikTok Handle', type: 'text', placeholder: '@' },
      { id: 'brokerage', label: 'Current Brokerage / Team', type: 'text' },
      { id: 'market_areas', label: 'What market or geographic areas do you currently serve or want to serve?', type: 'textarea', required: true },
      { id: 'years_in_industry', label: 'How long have you been in your industry/business?', type: 'text', required: true },
      { id: 'journey', label: 'Tell me about your professional journey and what led you to what you’re doing today.', type: 'textarea', required: true },
      { id: 'enjoy_most', label: 'What do you genuinely enjoy most about what you do?', type: 'textarea', required: true },
    ],
  },
  {
    key: 'business',
    num: '02',
    title: 'Your Business',
    highlight: 'Business',
    prompt: 'Where things stand today, what’s working, and where you want to go next.', // NEW COPY
    reminder: 'Undersold is overlooked. Name your value.',
    values: ['Be clear', 'Be confident', 'Be specific', 'Be visible'],
    questions: [
      { id: 'business_stage', label: 'How would you describe where your business is currently?', type: 'textarea', required: true },
      {
        id: 'services',
        label: 'Which services/client types are currently part of your business?',
        hint: 'Select all that apply.',
        type: 'checkbox',
        required: true,
        allowOther: true,
        options: ['Buyers', 'Sellers', 'Renters', 'Investors', 'New Construction', 'Relocation', 'Luxury', 'Commercial', 'Other'],
      },
      { id: 'known_for', label: 'Which areas do you MOST want to become known for?', type: 'textarea', required: true },
      { id: 'lead_sources', label: 'Where are your leads currently coming from?', type: 'textarea', required: true },
      { id: 'what_worked', label: 'What do you feel has worked well for you so far?', type: 'textarea', required: true },
      { id: 'where_stuck', label: 'What hasn’t worked or where do you feel stuck?', type: 'textarea', required: true },
      { id: 'top_goals', label: 'What are your TOP 3 business goals for the next 12 months?', type: 'textarea', required: true, placeholder: '1.\n2.\n3.' },
      { id: 'amazing_year', label: 'If we were talking one year from now and you said, “This was an amazing year for my business,” what would have happened?', type: 'textarea', required: true },
    ],
  },
  {
    key: 'audience',
    num: '03',
    title: 'Who You Want to Reach',
    highlight: 'Reach',
    prompt: 'The people you want your brand to find, and what they need from you.', // NEW COPY
    reminder: 'If you talk to everyone, you reach no one. Choose your room.',
    values: ['Be specific', 'Be relevant', 'Be clear', 'Be found'],
    questions: [
      { id: 'dream_client', label: 'Describe your dream client. Who would you genuinely LOVE working with?', type: 'textarea', required: true },
      {
        id: 'life_stages',
        label: 'Are there particular life stages or situations you want your brand to speak to?',
        hint: 'Examples: relocating professionals, first-time buyers, remote workers, growing families, people moving to the Houston area, etc.',
        type: 'textarea',
        required: true,
      },
      { id: 'client_fears', label: 'What problems, fears or questions do you notice your ideal clients have?', type: 'textarea', required: true },
    ],
  },
  {
    key: 'personal_brand',
    num: '04',
    title: 'Your Personal Brand',
    highlight: 'Brand',
    prompt: 'How you want to be seen, remembered and talked about.', // NEW COPY
    reminder: 'Your brand isn’t what you say it is. It’s what people experience.',
    values: ['Be intentional', 'Be consistent', 'Be authentic', 'Be unforgettable'],
    questions: [
      { id: 'realtor_when', label: 'Finish this sentence: “I want to be the Realtor people think of when…”', type: 'textarea', required: true },
      { id: 'themes_values', label: 'What themes or values do you want your personal brand to represent?', type: 'textarea', required: true },
      { id: 'lifestyle', label: 'What type of lifestyle do you want your brand to communicate?', type: 'textarea', required: true },
    ],
  },
  {
    key: 'visual',
    num: '05',
    title: 'Visual Identity',
    highlight: 'Visual',
    prompt: 'Colors, styles and inspiration that feel like you.', // NEW COPY
    reminder: 'Your look should feel like you before anyone reads a word.', // NEW COPY
    values: ['Be cohesive', 'Be recognizable', 'Be intentional', 'Be YOU'], // NEW COPY
    questions: [
      { id: 'has_logo', label: 'Do you currently have a logo?', type: 'textarea', required: true },
      { id: 'has_website', label: 'Do you currently have a personal website?', type: 'textarea', required: true },
      { id: 'colors_like', label: 'Are there colors you’re drawn to?', type: 'textarea', required: true },
      {
        id: 'inspiration',
        label: 'Share 2 to 5 brands, creators, Realtors or accounts whose visual identity you love. Tell me what you like about them.',
        hint: 'Add as many as you like below anything already listed.',
        type: 'textarea',
        required: true,
      },
      { id: 'pinterest', label: 'Pinterest Board Link, if applicable', type: 'url', placeholder: 'https://pinterest.com/…' },
    ],
  },
  {
    key: 'content',
    num: '06',
    title: 'Content & Social Media',
    highlight: 'Social',
    prompt: 'How you show up online today, and what would make it feel easier.', // NEW COPY
    reminder: 'Your feed is your front door. Curate on purpose.',
    values: ['Be searchable', 'Be current', 'Be aligned', 'Be proud'],
    questions: [
      { id: 'posting_now', label: 'How often are you currently posting on Instagram?', type: 'text', required: true },
      {
        id: 'posting_goal',
        label: 'What posting schedule would you like to work toward?',
        type: 'schedule',
        required: true,
        fields: [
          { key: 'ig_stories', label: 'Instagram Stories' },
          { key: 'ig_grid', label: 'Instagram Grid' },
          { key: 'tiktok', label: 'TikTok' },
        ],
      },
      {
        id: 'blockers',
        label: 'What usually prevents you from being consistent?',
        hint: 'Select all that apply.',
        type: 'checkbox',
        required: true,
        allowOther: true,
        options: ['Don’t know what to post', 'Overthinking', 'Lack of time', 'Filming', 'Editing', 'Confidence on camera', 'Lack of strategy', 'Posting consistently', 'Other'],
      },
      { id: 'enjoy_creating', label: 'What kinds of content do you ENJOY creating?', type: 'textarea', required: true },
      { id: 'not_enjoy_creating', label: 'What kinds of content do you NOT enjoy creating?', type: 'textarea', required: true },
      { id: 'camera_comfort', label: 'How comfortable are you being the face of your brand?', type: 'scale', required: true, min: 1, max: 10, minLabel: 'Not at all', maxLabel: 'Completely' },
      {
        id: 'share_online',
        label: 'What parts of your life are you comfortable sharing online?',
        hint: 'Examples: work from home life, wellness, fashion, food, routines, family, travel, faith, home, Houston lifestyle, etc.',
        type: 'textarea',
        required: true,
      },
      { id: 'skills_to_learn', label: 'Are there specific content skills you’d like to learn?', type: 'textarea' },
    ],
  },
  {
    key: 'marketing',
    num: '07',
    title: 'Marketing, Networking & Visibility',
    highlight: 'Visibility',
    prompt: 'How people find you beyond social media, and what would make getting out there feel good.', // NEW COPY
    reminder: 'Motion beats perfection. Start this week.',
    values: ['Be brave', 'Be public', 'Be relentless', 'Be YOU'],
    questions: [
      { id: 'marketing_now', label: 'How are you currently marketing yourself outside of organic social media?', type: 'textarea', required: true },
      { id: 'has_crm', label: 'Do you currently maintain a CRM/database of leads and contacts?', type: 'text', required: true },
      { id: 'do_more', label: 'What would you like to do more of outside of social media?', type: 'textarea', required: true },
      { id: 'networking_hard', label: 'What currently makes networking difficult or uncomfortable?', type: 'textarea', required: true },
      {
        id: 'networking_enjoy',
        label: 'What kinds of environments would you actually ENJOY networking in?',
        hint: 'Examples: wellness events, women’s events, happy hours, professional mixers, community events, new development events, small dinners, fitness classes, etc.',
        type: 'textarea',
        required: true,
      },
      { id: 'intro_confidence', label: 'How confident do you currently feel introducing yourself, explaining what you do and talking about your business to someone new?', type: 'scale', required: true, min: 1, max: 10, minLabel: 'Not yet', maxLabel: 'Very confident' },
      { id: 'room_confidence', label: 'What would make you feel more confident walking into a room and networking?', type: 'textarea', required: true },
      { id: 'communities', label: 'Are there communities, organizations, memberships or professional groups you’re already part of?', type: 'textarea' },
    ],
  },
  {
    key: 'support',
    num: '08',
    title: 'Support & Final Thoughts',
    highlight: 'Final',
    prompt: 'Almost done. Tell me where you want the most support.', // NEW COPY
    reminder: 'You don’t have to build it alone.', // NEW COPY
    values: ['Be open', 'Be honest', 'Be ready', 'Be YOU'], // NEW COPY
    questions: [
      {
        id: 'support_top3',
        label: 'Where do you feel you need the MOST support?',
        hint: 'Select your top 3.',
        type: 'checkbox',
        required: true,
        maxSelect: 3,
        options: ['Brand Positioning', 'Visual Branding', 'Content Strategy', 'Social Media', 'Marketing', 'Lead Generation', 'Networking', 'Visibility', 'Confidence', 'Consistency', 'Client Experience'],
      },
      {
        id: 'support_type',
        label: 'After receiving your strategy, what kind of support would interest you?',
        type: 'checkbox',
        required: true,
        options: [
          'I want the strategy and plan to execute independently',
          'I’d like occasional strategy/accountability sessions',
          'I’d like help implementing certain pieces',
          'I’d like hands-on content/marketing support',
          'I’m not sure yet',
        ],
      },
      { id: 'win', label: 'What would make your CJE Media Brand Strategy Intensive feel like a WIN for you?', type: 'textarea', required: true },
      { id: 'anything_else', label: 'Anything else Ciara J. should know before developing your strategy?', type: 'textarea' },
    ],
  },
]

export const TEMPLATES: Record<string, { label: string; sections: QuestionSection[] }> = {
  'real-estate': { label: 'Real Estate Brand Strategy', sections: realEstateSections },
}

export const DEFAULT_TEMPLATE = 'real-estate'

export function getSections(template: string | null | undefined): QuestionSection[] {
  return (TEMPLATES[template || DEFAULT_TEMPLATE] || TEMPLATES[DEFAULT_TEMPLATE]).sections
}

export function getQuestionMap(template: string | null | undefined): Record<string, Question> {
  const map: Record<string, Question> = {}
  for (const s of getSections(template)) for (const q of s.questions) map[q.id] = q
  return map
}

// ---------- answer helpers ----------

export function isAnswered(q: Question, value: AnswerValue, answers?: Answers): boolean {
  if (value === null || value === undefined) return false
  if (q.type === 'checkbox') {
    if (!Array.isArray(value) || value.length === 0) return false
    // "Other" alone requires its text
    if (q.allowOther && value.length === 1 && value[0] === 'Other') {
      const other = answers?.[`${q.id}_other`]
      return typeof other === 'string' && other.trim().length > 0
    }
    return true
  }
  if (q.type === 'scale') return typeof value === 'number' && value > 0
  if (q.type === 'schedule') {
    if (typeof value !== 'object' || Array.isArray(value)) return false
    return Object.values(value as Record<string, string>).some((v) => (v || '').trim().length > 0)
  }
  return typeof value === 'string' && value.trim().length > 0
}

export function computeProgress(template: string, answers: Answers): number {
  const all = getSections(template).flatMap((s) => s.questions)
  if (all.length === 0) return 0
  const done = all.filter((q) => isAnswered(q, answers[q.id], answers)).length
  return Math.round((done / all.length) * 100)
}

export function missingRequired(template: string, answers: Answers): { section: number; question: Question }[] {
  const out: { section: number; question: Question }[] = []
  getSections(template).forEach((s, i) => {
    for (const q of s.questions) {
      if (q.required && !isAnswered(q, answers[q.id], answers)) out.push({ section: i, question: q })
    }
  })
  return out
}

export function formatAnswer(q: Question, value: AnswerValue, answers?: Answers): string {
  if (!isAnswered(q, value, answers)) return ''
  if (q.type === 'checkbox' && Array.isArray(value)) {
    const other = answers?.[`${q.id}_other`]
    return value
      .map((v) => (v === 'Other' && typeof other === 'string' && other.trim() ? `Other: ${other.trim()}` : v))
      .join(', ')
  }
  if (q.type === 'scale') return `${value} / ${q.max ?? 10}`
  if (q.type === 'schedule' && value && typeof value === 'object' && !Array.isArray(value)) {
    const v = value as Record<string, string>
    return (q.fields || [])
      .filter((f) => (v[f.key] || '').trim())
      .map((f) => `${f.label}: ${v[f.key]}`)
      .join('\n')
  }
  return String(value)
}

// Only keep keys that belong to the template (plus "_other" companions)
// so a public client can never write arbitrary data into the row.
export function sanitizeAnswers(template: string, input: unknown): Answers {
  const out: Answers = {}
  if (!input || typeof input !== 'object') return out
  const src = input as Record<string, unknown>
  const map = getQuestionMap(template)
  for (const [id, q] of Object.entries(map)) {
    const v = src[id]
    if (v === undefined) continue
    if (v === null) { out[id] = null; continue }
    if (q.type === 'checkbox') {
      if (Array.isArray(v)) {
        let arr = v.filter((x): x is string => typeof x === 'string' && (q.options || []).includes(x))
        if (q.maxSelect) arr = arr.slice(0, q.maxSelect)
        out[id] = arr
      }
      if (q.allowOther && typeof src[`${id}_other`] === 'string') {
        out[`${id}_other`] = (src[`${id}_other`] as string).slice(0, 2000)
      }
    } else if (q.type === 'scale') {
      const n = Number(v)
      if (Number.isFinite(n) && n >= (q.min ?? 1) && n <= (q.max ?? 10)) out[id] = Math.round(n)
    } else if (q.type === 'schedule') {
      if (typeof v === 'object' && !Array.isArray(v)) {
        const rec: Record<string, string> = {}
        for (const f of q.fields || []) {
          const fv = (v as Record<string, unknown>)[f.key]
          if (typeof fv === 'string') rec[f.key] = fv.slice(0, 200)
        }
        out[id] = rec
      }
    } else if (typeof v === 'string') {
      out[id] = v.slice(0, 10000)
    }
  }
  return out
}
