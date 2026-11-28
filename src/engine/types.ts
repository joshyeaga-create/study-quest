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

export type DiagramId =
  | 'research-pipeline'
  | 'sources-pyramid'
  | 'methodology-map'
  | 'privacy-shield'
  | 'journal-compass'
  | 'access-routes'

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
  diagramId?: DiagramId
  unlockedAtStepId?: string
}

export interface ChalkboardCompareSide {
  badge: BilingualText
  heading: BilingualText
  example: BilingualText
  verdict: 'good' | 'bad' | 'neutral'
}

export interface ChalkboardTile {
  icon: string
  title: BilingualText
  detail: BilingualText
  accent?: 'gold' | 'teal' | 'crimson' | 'slate'
}

export interface ChalkboardVisual {
  kicker: BilingualText
  title: BilingualText
  layout: 'diagram' | 'compare' | 'tiles'
  diagramId?: DiagramId
  caption?: BilingualText
  compare?: [ChalkboardCompareSide, ChalkboardCompareSide]
  tiles?: ChalkboardTile[]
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
  /** Live visual teaching board displayed right on the top stage beside the speaker */
  chalkboard?: ChalkboardVisual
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

/* ==========================================================================
   5 REUSABLE TACTILE MINI-GAME STEP TYPES
   ========================================================================== */

export interface BlueprintSequenceItem {
  id: string
  label: BilingualText
  sublabel?: BilingualText
  icon?: string
}

export interface BlueprintMatchRound {
  id: string
  scenario: BilingualText
  correctOptionId: string
  options: {
    id: string
    label: BilingualText
    icon?: string
  }[]
  explanation: BilingualText
  wrongFeedback: BilingualText
}

export interface BlueprintBuilderStep {
  id: string
  type: 'blueprint_builder'
  mode: 'sequence' | 'match'
  title: BilingualText
  instruction: BilingualText
  backgroundId: string
  conceptTag: BilingualText
  /** For mode === 'sequence': items listed in their TRUE logical order */
  orderedItems?: BlueprintSequenceItem[]
  /** Initial scrambled order of item IDs */
  scrambledOrder?: string[]
  sequenceWrongHint?: BilingualText
  /** For mode === 'match': scenario-to-method snapping rounds */
  matchRounds?: BlueprintMatchRound[]
  unlockEvidenceIds?: string[]
  outroLines?: DialogueLine[]
}

export interface SortingTrayDef {
  id: string
  label: BilingualText
  sublabel: BilingualText
  color: 'gold' | 'teal' | 'violet' | 'crimson'
  icon: string
}

export interface SortingItemDef {
  id: string
  title: BilingualText
  detail: BilingualText
  correctTrayId: string
  correctNote: BilingualText
  wrongHint: BilingualText
}

export interface SortingDeskStep {
  id: string
  type: 'sorting_desk'
  title: BilingualText
  instruction: BilingualText
  backgroundId: string
  conceptTag: BilingualText
  trays: SortingTrayDef[]
  items: SortingItemDef[]
  unlockEvidenceIds?: string[]
  outroLines?: DialogueLine[]
}

export interface RedactorToken {
  id: string
  label: BilingualText
  value: BilingualText
  /** True if this is private identifying info that MUST be black-marker redacted */
  isPrivate: boolean
  feedback: BilingualText
}

export interface PrivacyRedactorStep {
  id: string
  type: 'privacy_redactor'
  title: BilingualText
  instruction: BilingualText
  backgroundId: string
  conceptTag: BilingualText
  documentTitle: BilingualText
  documentCode: string
  excerptIntro: BilingualText
  tokens: RedactorToken[]
  unlockEvidenceIds?: string[]
  outroLines?: DialogueLine[]
}

export interface GlitchRound {
  id: string
  conceptTag: BilingualText
  /** Sentence tokens — exactly ONE has isGlitch: true */
  tokens: {
    id: string
    text: BilingualText
    isGlitch?: boolean
  }[]
  replacements: {
    id: string
    label: BilingualText
    isCorrect: boolean
    wrongFeedback?: BilingualText
  }[]
  fixedExplanation: BilingualText
}

export interface GlitchFixerStep {
  id: string
  type: 'glitch_fixer'
  title: BilingualText
  instruction: BilingualText
  backgroundId: string
  conceptTag: BilingualText
  rounds: GlitchRound[]
  unlockEvidenceIds?: string[]
  outroLines?: DialogueLine[]
}

export interface DocumentClause {
  id: string
  clauseNumber: string
  text: BilingualText
  isRedFlag: boolean
  flagNote: BilingualText
}

export interface InspectableDocument {
  id: string
  stampCode: string
  headerTitle: BilingualText
  senderLine: BilingualText
  clauses: DocumentClause[]
  correctVerdict: 'approve' | 'reject'
  shoutText: BilingualText
  successNote: BilingualText
  wrongVerdictHint: BilingualText
  missingFlagsHint: BilingualText
}

export interface DocumentInspectorStep {
  id: string
  type: 'document_inspector'
  title: BilingualText
  instruction: BilingualText
  backgroundId: string
  conceptTag: BilingualText
  /** Optional intro dialogue before sliding the document onto the desk */
  introLines?: DialogueLine[]
  documents: InspectableDocument[]
  unlockEvidenceIds?: string[]
  outroLines?: DialogueLine[]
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

export type EpisodeStep =
  | BriefingStep
  | BlueprintBuilderStep
  | SortingDeskStep
  | PrivacyRedactorStep
  | GlitchFixerStep
  | DocumentInspectorStep
  | CrossExamStep
  | ShowdownStep

export interface EpisodeAct {
  id: string
  actNumber: string
  phase?: 'prologue' | 'trial'
  tensionLevel?: 'cozy' | 'high' | 'climax'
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
