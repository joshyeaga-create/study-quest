export type SubjectLanguage = 'en' | 'ar' | 'other'

export type ArabicMode = 'off' | 'fusha' | 'egyptian'

export type DifficultyMode = 'study' | 'exam'

export type ThemePackId =
  | 'lexicon-archive'
  | 'clinical-er'
  | 'cyber-warroom'
  | 'science-lab'
  | 'grand-court'
  | 'boardroom'

export interface BilingualText {
  en: string
  fusha?: string
  egyptian?: string
}

export type ExpressionKey = 'neutral' | 'shocked' | 'confident' | 'thinking'

export interface CharacterDef {
  id: string
  name: BilingualText
  role: BilingualText
  accentColor: string
  voicePitch: number
  voiceWave?: 'square' | 'triangle'
  sprites: Partial<Record<ExpressionKey, string>>
}

export interface EvidenceCard {
  id: string
  category: BilingualText
  title: BilingualText
  subtitle: BilingualText
  icon: 'scroll' | 'compass' | 'flask' | 'shield' | 'lock' | 'journal' | 'scale' | 'key' | 'network'
  summary: BilingualText
  keyPoints: BilingualText[]
  formula?: string
  codeBlock?: string
  diagramId?:
    | 'research-pipeline'
    | 'sources-pyramid'
    | 'methodology-map'
    | 'privacy-shield'
    | 'journal-compass'
    | 'access-routes'
  unlockedAtStepId?: string
}

export interface DialogueLine {
  speakerId: string
  expression?: ExpressionKey
  text: BilingualText
  backgroundId?: string
  sfx?: 'blip' | 'chime' | 'dramatic' | 'shock' | 'slam'
  shake?: boolean
  flash?: boolean
  unlockEvidenceIds?: string[]
  shoutBanner?: BilingualText
}

export interface BriefingChoice {
  id: string
  prompt: BilingualText
  speakerId: string
  options: {
    id: string
    label: BilingualText
    isCorrect: boolean
    responseLines: DialogueLine[]
  }[]
  conceptTag: BilingualText
}

export interface BriefingStep {
  id: string
  type: 'briefing'
  title: BilingualText
  backgroundId: string
  lines: DialogueLine[]
  checkIn?: BriefingChoice
}

export interface TestimonyStatement {
  id: string
  speakerId: string
  expression?: ExpressionKey
  text: BilingualText
  pressDialogue: DialogueLine[]
  /** If this statement contains the flaw, specify the evidence card IDs that refute it */
  contradictedByEvidenceIds?: string[]
  /** Shout-out text like "METHOD FLAW!", "ETHICS BREACH!", "CITATION ERROR!" */
  shoutText?: BilingualText
  /** Dialogue played when the player nails the contradiction */
  refutationLines?: DialogueLine[]
}

export interface CrossExamStep {
  id: string
  type: 'cross_exam'
  title: BilingualText
  subtitle: BilingualText
  backgroundId: string
  witnessId: string
  conceptTag: BilingualText
  introLines: DialogueLine[]
  statements: TestimonyStatement[]
  wrongEvidenceHint: BilingualText
  wrongStatementHint: BilingualText
  outroLines?: DialogueLine[]
}

export interface ShowdownStage {
  id: string
  speakerId: string
  expression?: ExpressionKey
  prompt: BilingualText
  conceptTag: BilingualText
  mode: 'choice' | 'evidence'
  /** For choice mode */
  options?: {
    id: string
    label: BilingualText
    isCorrect: boolean
    wrongFeedback?: BilingualText
  }[]
  /** For evidence mode */
  correctEvidenceIds?: string[]
  wrongEvidenceFeedback?: BilingualText
  shoutText: BilingualText
  successLines: DialogueLine[]
}

export interface ShowdownStep {
  id: string
  type: 'showdown'
  title: BilingualText
  subtitle: BilingualText
  backgroundId: string
  introLines: DialogueLine[]
  stages: ShowdownStage[]
  victoryLines: DialogueLine[]
}

export type EpisodeStep = BriefingStep | CrossExamStep | ShowdownStep

export interface EpisodeAct {
  id: string
  actNumber: string
  title: BilingualText
  subtitle: BilingualText
  locationStamp: string
  timeStamp: string
  defaultBackgroundId: string
  steps: EpisodeStep[]
}

export interface IntroBeat {
  text: BilingualText
  speakerLabel?: BilingualText
  mood?: 'dark' | 'reveal' | 'dramatic'
}

export interface IntroSequence {
  locationStamp: string
  timeStamp: string
  archiveCode: string
  backgroundId: string
  beats: IntroBeat[]
}

export interface ThemeTokens {
  id: ThemePackId
  label: string
  bgDeep: string
  bgPanel: string
  bgPanelAlt: string
  bgDialogue: string
  surfaceCard: string
  borderPixel: string
  borderLight: string
  textMain: string
  textMuted: string
  accentPrimary: string
  accentPrimaryDark: string
  accentSecondary: string
  accentDanger: string
  accentSuccess: string
  shoutBg: string
  shoutText: string
  folioTerm: BilingualText
  pressTerm: BilingualText
  presentTerm: BilingualText
  credibilityTerm: BilingualText
  bgmStyle: 'archive' | 'clinical' | 'cyber' | 'court'
}

export interface EpisodeData {
  id: string
  slug: string
  subjectLanguage: SubjectLanguage
  themeId: ThemePackId
  themeOverrides?: Partial<ThemeTokens>
  courseBadge: string
  episodeNumber: string
  title: BilingualText
  subtitle: BilingualText
  tagline: BilingualText
  estimatedMinutes: number
  titleBackgroundId: string
  backgrounds: Record<string, string>
  cast: Record<string, CharacterDef>
  evidence: EvidenceCard[]
  intro: IntroSequence
  acts: EpisodeAct[]
  debriefSummary: {
    heading: BilingualText
    closingQuote: BilingualText
    speakerId: string
  }
}

export interface MistakeRecord {
  stepId: string
  conceptTag: BilingualText
  attemptedLabel: BilingualText
  hint: BilingualText
}

export interface SaveState {
  episodeId: string
  difficulty: DifficultyMode
  arabicMode: ArabicMode
  actIndex: number
  stepIndex: number
  credibility: number
  maxCredibility: number
  unlockedEvidenceIds: string[]
  mistakes: MistakeRecord[]
  correctFirstTryCount: number
  totalChallengesCount: number
  completed: boolean
  savedAt: number
}
