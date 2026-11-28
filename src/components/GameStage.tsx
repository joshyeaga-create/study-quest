import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { audio } from '../engine/audio'
import type {
  ArabicMode,
  BilingualText,
  BriefingStep,
  CrossExamStep,
  DialogueLine,
  DifficultyMode,
  EpisodeAct,
  EpisodeData,
  ExpressionKey,
  MistakeRecord,
  ShowdownStep,
  ThemeTokens,
} from '../engine/types'
import { ArabicToggles } from './ArabicToggles'
import { FolioDrawer } from './FolioDrawer'
import { BilingualBlock } from './RichText'

interface GameStageProps {
  episode: EpisodeData
  theme: ThemeTokens
  difficulty: DifficultyMode
  arabicMode: ArabicMode
  audioOn: boolean
  actIndex: number
  stepIndex: number
  credibility: number
  maxCredibility: number
  unlockedEvidenceIds: string[]
  onChangeArabicMode: (mode: ArabicMode) => void
  onToggleAudio: () => void
  onUnlockEvidence: (ids: string[]) => void
  onRecordMistake: (mistake: MistakeRecord) => void
  onRecordChallengeResult: (firstTryCorrect: boolean) => void
  onStepComplete: () => void
  onSwitchToStudyMode: () => void
  onRestoreCredibility: () => void
  onReturnTitle: () => void
}

type SubPhase =
  | 'act_banner'
  | 'dialogue'
  | 'briefing_checkin'
  | 'cross_statements'
  | 'cross_subdialogue'
  | 'showdown_stage'
  | 'showdown_subdialogue'
  | 'exam_depleted'

export const GameStage: React.FC<GameStageProps> = ({
  episode,
  theme,
  difficulty,
  arabicMode,
  audioOn,
  actIndex,
  stepIndex,
  credibility,
  maxCredibility,
  unlockedEvidenceIds,
  onChangeArabicMode,
  onToggleAudio,
  onUnlockEvidence,
  onRecordMistake,
  onRecordChallengeResult,
  onStepComplete,
  onSwitchToStudyMode,
  onRestoreCredibility,
  onReturnTitle,
}) => {
  const act: EpisodeAct = episode.acts[actIndex]
  const step = act.steps[stepIndex]

  const [subPhase, setSubPhase] = useState<SubPhase>(stepIndex === 0 ? 'act_banner' : 'dialogue')
  const [lineIdx, setLineIdx] = useState(0)
  const [subLines, setSubLines] = useState<DialogueLine[]>([])
  const [subLineIdx, setSubLineIdx] = useState(0)
  const [afterSubDialogue, setAfterSubDialogue] = useState<
    'return_statements' | 'advance_step' | 'next_showdown' | 'finish_showdown'
  >('return_statements')

  // Cross-examination state
  const [statementIdx, setStatementIdx] = useState(0)
  const [hadMistakeOnCurrentChallenge, setHadMistakeOnCurrentChallenge] = useState(false)

  // Showdown state
  const [showdownStageIdx, setShowdownStageIdx] = useState(0)
  const [feedbackBanner, setFeedbackBanner] = useState<BilingualText | null>(null)

  // Visual juice & UI state
  const [visibleChars, setVisibleChars] = useState(0)
  const [folioOpen, setFolioOpen] = useState(false)
  const [folioPresentMode, setFolioPresentMode] = useState(false)
  const [unreadFolioCount, setUnreadFolioCount] = useState(0)
  const [folioToast, setFolioToast] = useState<string | null>(null)
  const [shoutOverlay, setShoutOverlay] = useState<BilingualText | null>(null)
  const [isShaking, setIsShaking] = useState(false)
  const [isFlashing, setIsFlashing] = useState(false)
  const lastStepKeyRef = useRef<string>('')

  // Reset local step state whenever actIndex or stepIndex changes
  useEffect(() => {
    const key = `${actIndex}:${stepIndex}`
    if (lastStepKeyRef.current === key) return
    lastStepKeyRef.current = key

    setLineIdx(0)
    setSubLines([])
    setSubLineIdx(0)
    setStatementIdx(0)
    setShowdownStageIdx(0)
    setHadMistakeOnCurrentChallenge(false)
    setFeedbackBanner(null)
    setFolioOpen(false)
    setFolioPresentMode(false)
    setVisibleChars(0)

    if (stepIndex === 0) {
      setSubPhase('act_banner')
    } else {
      setSubPhase('dialogue')
    }

    // Switch retro BGM mood per step type
    if (step.type === 'briefing') audio.setBgmTrack('briefing')
    else if (step.type === 'cross_exam') audio.setBgmTrack('audit')
    else audio.setBgmTrack('showdown')
  }, [actIndex, stepIndex, step.type])

  // Auto-advance Act Banner
  useEffect(() => {
    if (subPhase !== 'act_banner') return
    audio.playFolioChime()
    const timer = window.setTimeout(() => {
      setSubPhase('dialogue')
    }, 1750)
    return () => window.clearTimeout(timer)
  }, [subPhase])

  const triggerShakeAndFlash = useCallback((shake = true, flash = true) => {
    if (shake) {
      setIsShaking(true)
      window.setTimeout(() => setIsShaking(false), 460)
    }
    if (flash) {
      setIsFlashing(true)
      window.setTimeout(() => setIsFlashing(false), 260)
    }
  }, [])

  const triggerShout = useCallback(
    (banner: BilingualText, onDone?: () => void) => {
      audio.playShoutImpact()
      triggerShakeAndFlash(true, true)
      setShoutOverlay(banner)
      window.setTimeout(() => {
        setShoutOverlay(null)
        onDone?.()
      }, 1150)
    },
    [triggerShakeAndFlash],
  )

  // Determine active dialogue line currently displayed
  const activeDialogueLine: DialogueLine | null = useMemo(() => {
    if (subPhase === 'dialogue') {
      if (step.type === 'briefing') return step.lines[lineIdx] ?? null
      if (step.type === 'cross_exam') return step.introLines[lineIdx] ?? null
      if (step.type === 'showdown') return step.introLines[lineIdx] ?? null
    }
    if (subPhase === 'cross_subdialogue' || subPhase === 'showdown_subdialogue') {
      return subLines[subLineIdx] ?? null
    }
    if (subPhase === 'cross_statements' && step.type === 'cross_exam') {
      const st = step.statements[statementIdx]
      if (!st) return null
      return {
        speakerId: st.speakerId,
        expression: st.expression,
        text: st.text,
      }
    }
    if (subPhase === 'briefing_checkin' && step.type === 'briefing' && step.checkIn) {
      return {
        speakerId: step.checkIn.speakerId,
        expression: 'thinking',
        text: step.checkIn.prompt,
      }
    }
    if (subPhase === 'showdown_stage' && step.type === 'showdown') {
      const st = step.stages[showdownStageIdx]
      if (!st) return null
      return {
        speakerId: st.speakerId,
        expression: st.expression,
        text: st.prompt,
      }
    }
    return null
  }, [subPhase, step, lineIdx, subLines, subLineIdx, statementIdx, showdownStageIdx])

  // Handle line-level effects (evidence unlocks, SFX, screen shake)
  const handledLineEffectRef = useRef<string>('')
  useEffect(() => {
    if (!activeDialogueLine) return
    const effectKey = `${actIndex}:${stepIndex}:${subPhase}:${lineIdx}:${subLineIdx}:${statementIdx}:${showdownStageIdx}`
    if (handledLineEffectRef.current === effectKey) return
    handledLineEffectRef.current = effectKey

    setVisibleChars(0)

    if (activeDialogueLine.sfx === 'chime') audio.playFolioChime()
    else if (activeDialogueLine.sfx === 'dramatic') audio.playShoutImpact()
    else if (activeDialogueLine.sfx === 'slam') audio.playDeskSlam()
    else if (activeDialogueLine.sfx === 'shock') audio.playWrongBuzz()

    if (activeDialogueLine.shake || activeDialogueLine.flash) {
      triggerShakeAndFlash(Boolean(activeDialogueLine.shake), Boolean(activeDialogueLine.flash))
    }

    if (activeDialogueLine.unlockEvidenceIds && activeDialogueLine.unlockEvidenceIds.length > 0) {
      const newlyUnlocked = activeDialogueLine.unlockEvidenceIds.filter(
        (id) => !unlockedEvidenceIds.includes(id),
      )
      if (newlyUnlocked.length > 0) {
        onUnlockEvidence(newlyUnlocked)
        setUnreadFolioCount((c) => c + newlyUnlocked.length)
        const firstCard = episode.evidence.find((e) => e.id === newlyUnlocked[0])
        setFolioToast(
          newlyUnlocked.length > 1
            ? `${newlyUnlocked.length} Study Cards Logged in ${theme.folioTerm.en}!`
            : `${firstCard?.title.en ?? 'Study Card'} logged!`,
        )
        window.setTimeout(() => setFolioToast(null), 2900)
      }
    }
  }, [
    activeDialogueLine,
    actIndex,
    stepIndex,
    subPhase,
    lineIdx,
    subLineIdx,
    statementIdx,
    showdownStageIdx,
    unlockedEvidenceIds,
    onUnlockEvidence,
    episode.evidence,
    theme.folioTerm.en,
    triggerShakeAndFlash,
  ])

  // Typewriter animation for the active line
  const activeSpeaker = activeDialogueLine ? episode.cast[activeDialogueLine.speakerId] : null
  const isTyping = Boolean(
    activeDialogueLine && visibleChars < activeDialogueLine.text.en.length,
  )

  useEffect(() => {
    if (!activeDialogueLine || subPhase === 'act_banner' || subPhase === 'exam_depleted') return
    if (visibleChars < activeDialogueLine.text.en.length) {
      const timer = window.setTimeout(() => {
        setVisibleChars((c) => Math.min(activeDialogueLine.text.en.length, c + 2))
        if (activeSpeaker) {
          audio.playVoiceBlip(activeSpeaker.voicePitch, activeSpeaker.voiceWave ?? 'square')
        }
      }, 18)
      return () => window.clearTimeout(timer)
    }
  }, [activeDialogueLine, visibleChars, activeSpeaker, subPhase])

  const finishTyping = useCallback(() => {
    if (activeDialogueLine) {
      setVisibleChars(activeDialogueLine.text.en.length)
    }
  }, [activeDialogueLine])

  // Advance standard dialogue
  const handleAdvanceDialogue = useCallback(() => {
    audio.unlock()
    if (subPhase === 'act_banner') {
      setSubPhase('dialogue')
      return
    }
    if (shoutOverlay || folioOpen) return

    if (isTyping) {
      finishTyping()
      return
    }

    audio.playUiClick()

    if (subPhase === 'dialogue') {
      if (step.type === 'briefing') {
        const bStep = step as BriefingStep
        if (lineIdx + 1 < bStep.lines.length) {
          setLineIdx((i) => i + 1)
        } else if (bStep.checkIn) {
          setSubPhase('briefing_checkin')
        } else {
          onStepComplete()
        }
        return
      }
      if (step.type === 'cross_exam') {
        const cStep = step as CrossExamStep
        if (lineIdx + 1 < cStep.introLines.length) {
          setLineIdx((i) => i + 1)
        } else {
          setStatementIdx(0)
          setSubPhase('cross_statements')
        }
        return
      }
      if (step.type === 'showdown') {
        const sStep = step as ShowdownStep
        if (lineIdx + 1 < sStep.introLines.length) {
          setLineIdx((i) => i + 1)
        } else {
          setShowdownStageIdx(0)
          setHadMistakeOnCurrentChallenge(false)
          setSubPhase('showdown_stage')
        }
        return
      }
    }

    if (subPhase === 'cross_subdialogue' || subPhase === 'showdown_subdialogue') {
      if (subLineIdx + 1 < subLines.length) {
        setSubLineIdx((i) => i + 1)
      } else {
        if (afterSubDialogue === 'return_statements') {
          setSubPhase('cross_statements')
        } else if (afterSubDialogue === 'advance_step') {
          if (step.type === 'cross_exam' && step.outroLines && step.outroLines.length > 0 && subLines !== step.outroLines) {
            setSubLines(step.outroLines)
            setSubLineIdx(0)
            setAfterSubDialogue('finish_showdown')
          } else {
            onStepComplete()
          }
        } else if (afterSubDialogue === 'next_showdown') {
          const sStep = step as ShowdownStep
          if (showdownStageIdx + 1 < sStep.stages.length) {
            setShowdownStageIdx((i) => i + 1)
            setHadMistakeOnCurrentChallenge(false)
            setFeedbackBanner(null)
            setSubPhase('showdown_stage')
          } else {
            setSubLines(sStep.victoryLines)
            setSubLineIdx(0)
            setAfterSubDialogue('finish_showdown')
          }
        } else if (afterSubDialogue === 'finish_showdown') {
          onStepComplete()
        }
      }
    }
  }, [
    subPhase,
    shoutOverlay,
    folioOpen,
    isTyping,
    finishTyping,
    step,
    lineIdx,
    subLineIdx,
    subLines,
    afterSubDialogue,
    showdownStageIdx,
    onStepComplete,
  ])

  // Briefing Check-In choice handler
  const handleBriefingChoice = (optionId: string) => {
    if (step.type !== 'briefing' || !step.checkIn) return
    const opt = step.checkIn.options.find((o) => o.id === optionId)
    if (!opt) return
    audio.unlock()
    if (opt.isCorrect) {
      audio.playFolioChime()
      onRecordChallengeResult(!hadMistakeOnCurrentChallenge)
      setSubLines(opt.responseLines)
      setSubLineIdx(0)
      setAfterSubDialogue('advance_step')
      setSubPhase('cross_subdialogue')
    } else {
      audio.playWrongBuzz()
      triggerShakeAndFlash(true, false)
      setHadMistakeOnCurrentChallenge(true)
      onRecordMistake({
        stepId: step.id,
        conceptTag: step.checkIn.conceptTag,
        attemptedLabel: opt.label,
        hint: opt.responseLines[0]?.text ?? { en: 'Review your Archive Folio!' },
      })
      setSubLines(opt.responseLines)
      setSubLineIdx(0)
      setAfterSubDialogue('advance_step')
      setSubPhase('cross_subdialogue')
    }
  }

  // Cross-Examination: Press current statement
  const handlePress = () => {
    if (step.type !== 'cross_exam') return
    const st = step.statements[statementIdx]
    if (!st) return
    audio.unlock()
    audio.playPressSting()
    setFeedbackBanner(null)
    triggerShout(theme.pressTerm, () => {
      setSubLines(st.pressDialogue)
      setSubLineIdx(0)
      setAfterSubDialogue('return_statements')
      setSubPhase('cross_subdialogue')
    })
  }

  // Cross-Examination or Showdown: Present Evidence card
  const handlePresentEvidence = (cardId: string) => {
    setFolioOpen(false)
    setFolioPresentMode(false)
    const card = episode.evidence.find((c) => c.id === cardId)

    if (step.type === 'cross_exam' && subPhase === 'cross_statements') {
      const st = step.statements[statementIdx]
      if (!st) return

      const hasContradictionHere = Boolean(
        st.contradictedByEvidenceIds && st.contradictedByEvidenceIds.length > 0,
      )
      const isRightCard = Boolean(st.contradictedByEvidenceIds?.includes(cardId))

      if (hasContradictionHere && isRightCard) {
        onRecordChallengeResult(!hadMistakeOnCurrentChallenge)
        setFeedbackBanner(null)
        triggerShout(st.shoutText ?? theme.presentTerm, () => {
          setSubLines(st.refutationLines ?? [])
          setSubLineIdx(0)
          setAfterSubDialogue('advance_step')
          setSubPhase('cross_subdialogue')
        })
      } else {
        audio.playWrongBuzz()
        triggerShakeAndFlash(true, false)
        setHadMistakeOnCurrentChallenge(true)
        const hint = hasContradictionHere ? step.wrongEvidenceHint : step.wrongStatementHint
        setFeedbackBanner(hint)
        onRecordMistake({
          stepId: step.id,
          conceptTag: step.conceptTag,
          attemptedLabel: card?.title ?? { en: cardId },
          hint,
        })
        if (difficulty === 'exam' && credibility - 1 <= 0) {
          setSubPhase('exam_depleted')
        }
      }
      return
    }

    if (step.type === 'showdown' && subPhase === 'showdown_stage') {
      const stage = step.stages[showdownStageIdx]
      if (!stage || stage.mode !== 'evidence') return
      if (stage.correctEvidenceIds?.includes(cardId)) {
        onRecordChallengeResult(!hadMistakeOnCurrentChallenge)
        setFeedbackBanner(null)
        triggerShout(stage.shoutText, () => {
          setSubLines(stage.successLines)
          setSubLineIdx(0)
          setAfterSubDialogue('next_showdown')
          setSubPhase('showdown_subdialogue')
        })
      } else {
        audio.playWrongBuzz()
        triggerShakeAndFlash(true, false)
        setHadMistakeOnCurrentChallenge(true)
        const hint = stage.wrongEvidenceFeedback ?? { en: 'Check your Folio cards carefully!' }
        setFeedbackBanner(hint)
        onRecordMistake({
          stepId: `${step.id}-${stage.id}`,
          conceptTag: stage.conceptTag,
          attemptedLabel: card?.title ?? { en: cardId },
          hint,
        })
        if (difficulty === 'exam' && credibility - 1 <= 0) {
          setSubPhase('exam_depleted')
        }
      }
    }
  }

  // Showdown choice handler
  const handleShowdownChoice = (optionId: string) => {
    if (step.type !== 'showdown') return
    const stage = step.stages[showdownStageIdx]
    if (!stage || !stage.options) return
    const opt = stage.options.find((o) => o.id === optionId)
    if (!opt) return

    audio.unlock()
    if (opt.isCorrect) {
      onRecordChallengeResult(!hadMistakeOnCurrentChallenge)
      setFeedbackBanner(null)
      triggerShout(stage.shoutText, () => {
        setSubLines(stage.successLines)
        setSubLineIdx(0)
        setAfterSubDialogue('next_showdown')
        setSubPhase('showdown_subdialogue')
      })
    } else {
      audio.playWrongBuzz()
      triggerShakeAndFlash(true, false)
      setHadMistakeOnCurrentChallenge(true)
      const hint = opt.wrongFeedback ?? { en: 'Not quite — try another deduction!' }
      setFeedbackBanner(hint)
      onRecordMistake({
        stepId: `${step.id}-${stage.id}`,
        conceptTag: stage.conceptTag,
        attemptedLabel: opt.label,
        hint,
      })
      if (difficulty === 'exam' && credibility - 1 <= 0) {
        setSubPhase('exam_depleted')
      }
    }
  }

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && folioOpen) {
        setFolioOpen(false)
        setFolioPresentMode(false)
        return
      }
      if (folioOpen || shoutOverlay || subPhase === 'exam_depleted') return

      if (e.key === 'f' || e.key === 'F') {
        setFolioOpen(true)
        setFolioPresentMode(false)
        setUnreadFolioCount(0)
        return
      }

      if (subPhase === 'cross_statements' && step.type === 'cross_exam') {
        if (e.key === 'ArrowRight') {
          audio.playUiClick()
          setFeedbackBanner(null)
          setStatementIdx((i) => (i + 1) % step.statements.length)
        } else if (e.key === 'ArrowLeft') {
          audio.playUiClick()
          setFeedbackBanner(null)
          setStatementIdx((i) => (i - 1 + step.statements.length) % step.statements.length)
        }
        return
      }

      if (
        (e.key === ' ' || e.key === 'Enter') &&
        (subPhase === 'dialogue' ||
          subPhase === 'cross_subdialogue' ||
          subPhase === 'showdown_subdialogue' ||
          subPhase === 'act_banner')
      ) {
        e.preventDefault()
        handleAdvanceDialogue()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [folioOpen, shoutOverlay, subPhase, step, handleAdvanceDialogue])

  // Determine background and character portrait to render on stage
  const bgKey = activeDialogueLine?.backgroundId ?? step.backgroundId ?? act.defaultBackgroundId
  const bgUrl = episode.backgrounds[bgKey] ?? episode.backgrounds[episode.titleBackgroundId]

  const stageCharacterId = useMemo(() => {
    if (activeDialogueLine && activeDialogueLine.speakerId !== 'reviewer') {
      return activeDialogueLine.speakerId
    }
    if (step.type === 'cross_exam') return step.witnessId
    if (step.type === 'showdown') {
      const st = step.stages[showdownStageIdx]
      if (st && st.speakerId !== 'reviewer') return st.speakerId
      return 'basil'
    }
    return 'nadia'
  }, [activeDialogueLine, step, showdownStageIdx])

  const stageCharacter = episode.cast[stageCharacterId]
  const activeExpression: ExpressionKey =
    activeDialogueLine?.speakerId === stageCharacterId && activeDialogueLine.expression
      ? activeDialogueLine.expression
      : 'neutral'
  const portraitSrc =
    stageCharacter?.sprites[activeExpression] ??
    stageCharacter?.sprites.neutral ??
    null

  const phaseLabel =
    step.type === 'briefing'
      ? 'BRIEFING'
      : step.type === 'cross_exam'
        ? 'PEER AUDIT'
        : 'FINAL SHOWDOWN'

  return (
    <div className={`game-shell ${isShaking ? 'is-shaking' : ''}`}>
      {/* TOP RETRO HUD BAR */}
      <header className="game-hud">
        <div className="hud-left">
          <button
            id="btn-hud-menu"
            type="button"
            className="pixel-icon-btn hud-menu-btn"
            onClick={() => {
              audio.playUiClick()
              onReturnTitle()
            }}
            title="Return to Title Screen (Progress Auto-Saved)"
          >
            ◀ MENU
          </button>
          <div className="hud-act-chip">
            <span className="hud-act-num">{act.actNumber}</span>
            <span className="hud-phase-tag">{phaseLabel}</span>
          </div>
        </div>

        <div className="hud-center">
          {difficulty === 'exam' ? (
            <div className="credibility-bar" aria-label={`Credibility: ${credibility} of ${maxCredibility}`}>
              <span className="credibility-label">{theme.credibilityTerm.en}</span>
              <div className="seal-pips">
                {Array.from({ length: maxCredibility }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`seal-pip ${idx < credibility ? 'is-intact' : 'is-broken'}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="study-mode-pill">∞ STUDY MODE</div>
          )}
        </div>

        <div className="hud-right">
          {/* Persistent 2 Arabic Toggle Buttons for English Subjects */}
          <ArabicToggles
            subjectLanguage={episode.subjectLanguage}
            arabicMode={arabicMode}
            onChange={onChangeArabicMode}
            compact
          />

          <button
            id="btn-open-folio"
            type="button"
            className={`pixel-folio-btn ${unreadFolioCount > 0 ? 'has-unread' : ''}`}
            onClick={() => {
              audio.playUiClick()
              setFolioPresentMode(false)
              setFolioOpen(true)
              setUnreadFolioCount(0)
            }}
          >
            <span>📜 {theme.folioTerm.en}</span>
            <span className="folio-count-badge">{unlockedEvidenceIds.length}</span>
          </button>

          <button
            id="btn-hud-audio"
            type="button"
            className={`pixel-icon-btn ${audioOn ? 'is-on' : ''}`}
            onClick={onToggleAudio}
            aria-label={audioOn ? 'Mute audio' : 'Enable audio'}
            title={audioOn ? 'Mute audio' : 'Enable audio'}
          >
            {audioOn ? '♪' : '✕'}
          </button>
        </div>
      </header>

      {/* MAIN RETRO STAGE */}
      <main className="stage-container">
        <section className="visual-stage" aria-label="Game Scene">
          <div
            className="stage-bg"
            style={{ backgroundImage: `url(${bgUrl})` }}
            aria-hidden="true"
          />
          <div className="stage-vignette" aria-hidden="true" />
          <div className="title-scanlines subtle" aria-hidden="true" />

          {/* Step Header Ribbon */}
          <div className="stage-step-ribbon">
            <span className="step-ribbon-dot" aria-hidden="true" />
            <span className="step-ribbon-title">{step.title.en}</span>
          </div>

          {/* Statement Progress Pips during Cross-Examination */}
          {step.type === 'cross_exam' && subPhase === 'cross_statements' && (
            <div className="statement-tracker" aria-label="Testimony Progress">
              <span className="tracker-label">
                TESTIMONY {statementIdx + 1} / {step.statements.length}
              </span>
              <div className="tracker-pips">
                {step.statements.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    className={`tracker-pip ${idx === statementIdx ? 'is-current' : ''}`}
                    onClick={() => {
                      audio.playUiClick()
                      setFeedbackBanner(null)
                      setStatementIdx(idx)
                    }}
                    aria-label={`Jump to statement ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Showdown Stage Progress */}
          {step.type === 'showdown' && subPhase === 'showdown_stage' && (
            <div className="statement-tracker is-showdown">
              <span className="tracker-label">
                SHOWDOWN STAGE {showdownStageIdx + 1} / {step.stages.length}
              </span>
            </div>
          )}

          {/* Pixel-Art Character Portrait */}
          {portraitSrc && (
            <div
              className={`character-portrait-wrap ${
                isTyping && activeDialogueLine?.speakerId === stageCharacterId ? 'is-talking' : ''
              } ${activeExpression === 'shocked' ? 'is-shocked' : ''}`}
            >
              <img
                src={portraitSrc}
                alt={stageCharacter?.name.en ?? 'Character'}
                className="character-sprite"
                draggable={false}
              />
            </div>
          )}

          {/* Folio Updated Toast */}
          {folioToast && (
            <div className="folio-toast" role="status">
              <span className="toast-star">★</span>
              <span>{folioToast}</span>
            </div>
          )}

          {/* White Impact Flash */}
          {isFlashing && <div className="stage-flash" aria-hidden="true" />}

          {/* Act Transition Banner Overlay */}
          {subPhase === 'act_banner' && (
            <div className="act-banner-overlay" onClick={handleAdvanceDialogue}>
              <div className="act-banner-card">
                <span className="act-banner-stamp">{act.timeStamp} · {act.locationStamp}</span>
                <div className="act-banner-num">{act.actNumber}</div>
                <h1 className="act-banner-title">
                  <BilingualBlock text={act.title} arabicMode={arabicMode} showBadge={false} />
                </h1>
                <div className="act-banner-sub">
                  <BilingualBlock text={act.subtitle} arabicMode={arabicMode} compact showBadge={false} />
                </div>
              </div>
            </div>
          )}

          {/* Full-Screen GBA Dramatic Shout-Out Overlay */}
          {shoutOverlay && (
            <div className="shout-overlay" role="alert">
              <div className="shout-speedlines" aria-hidden="true" />
              <div className="shout-burst">
                <div className="shout-en">{shoutOverlay.en}</div>
                {arabicMode !== 'off' && (
                  <div className="shout-ar" dir="rtl" lang="ar">
                    {arabicMode === 'fusha' ? shoutOverlay.fusha : shoutOverlay.egyptian}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* RETRO DIALOGUE & INTERACTION CONSOLE */}
        <section className="dialogue-console" aria-label="Dialogue and Controls">
          {subPhase === 'exam_depleted' ? (
            <div className="depleted-panel">
              <h2 className="depleted-title">CREDIBILITY SEALS DEPLETED!</h2>
              <p className="depleted-text">
                No worries — peer review takes sharp eyes! Review your Archive Folio and either retry this round with fresh seals or switch to Study Mode for unlimited retries.
              </p>
              <div className="depleted-actions">
                <button
                  type="button"
                  className="pixel-cta-primary"
                  onClick={() => {
                    audio.playFolioChime()
                    onRestoreCredibility()
                    setFeedbackBanner(null)
                    setSubPhase(step.type === 'showdown' ? 'showdown_stage' : 'cross_statements')
                  }}
                >
                  ↻ RETRY ROUND (FRESH SEALS)
                </button>
                <button
                  type="button"
                  className="pixel-cta-secondary"
                  onClick={() => {
                    audio.playUiClick()
                    onSwitchToStudyMode()
                    setFeedbackBanner(null)
                    setSubPhase(step.type === 'showdown' ? 'showdown_stage' : 'cross_statements')
                  }}
                >
                  ∞ SWITCH TO STUDY MODE
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Speaker Nameplate */}
              {activeSpeaker && (
                <div className="speaker-bar">
                  <div
                    className="speaker-nameplate"
                    style={{ borderColor: activeSpeaker.accentColor }}
                  >
                    <span
                      className="speaker-dot"
                      style={{ backgroundColor: activeSpeaker.accentColor }}
                      aria-hidden="true"
                    />
                    <span className="speaker-name-en">{activeSpeaker.name.en}</span>
                    {arabicMode !== 'off' && (
                      <span className="speaker-name-ar" dir="rtl" lang="ar">
                        · {arabicMode === 'fusha' ? activeSpeaker.name.fusha : activeSpeaker.name.egyptian}
                      </span>
                    )}
                  </div>
                  <span className="speaker-role-tag">{activeSpeaker.role.en}</span>
                </div>
              )}

              {/* Feedback Hint Strip if player missed */}
              {feedbackBanner && (
                <div className="feedback-hint-strip" role="status">
                  <span className="hint-icon">💡</span>
                  <BilingualBlock text={feedbackBanner} arabicMode={arabicMode} compact />
                </div>
              )}

              {/* Dialogue Text Box */}
              {activeDialogueLine && (
                <div
                  className={`dialogue-box ${
                    subPhase === 'cross_statements' ? 'is-testimony' : ''
                  }`}
                  onClick={() => {
                    if (
                      subPhase === 'dialogue' ||
                      subPhase === 'cross_subdialogue' ||
                      subPhase === 'showdown_subdialogue'
                    ) {
                      handleAdvanceDialogue()
                    } else if (isTyping) {
                      finishTyping()
                    }
                  }}
                >
                  <BilingualBlock
                    text={activeDialogueLine.text}
                    arabicMode={arabicMode}
                    visibleEnChars={visibleChars}
                  />
                </div>
              )}

              {/* CONTEXTUAL ACTION CONTROLS */}
              <div className="console-actions">
                {/* 1. Standard Dialogue Advance */}
                {(subPhase === 'dialogue' ||
                  subPhase === 'cross_subdialogue' ||
                  subPhase === 'showdown_subdialogue') && (
                  <button
                    id="btn-dialogue-next"
                    type="button"
                    className="pixel-cta-primary action-full-mobile"
                    onClick={handleAdvanceDialogue}
                  >
                    {isTyping ? 'REVEAL TEXT ▸' : 'CONTINUE ▸'}
                  </button>
                )}

                {/* 2. Briefing Check-In Choices */}
                {subPhase === 'briefing_checkin' &&
                  step.type === 'briefing' &&
                  step.checkIn && (
                    <div className="choice-grid">
                      {step.checkIn.options.map((opt, idx) => (
                        <button
                          key={opt.id}
                          type="button"
                          className="pixel-choice-btn"
                          onClick={() => handleBriefingChoice(opt.id)}
                        >
                          <span className="choice-key">{String.fromCharCode(65 + idx)}</span>
                          <BilingualBlock text={opt.label} arabicMode={arabicMode} compact />
                        </button>
                      ))}
                    </div>
                  )}

                {/* 3. Cross-Examination Controls */}
                {subPhase === 'cross_statements' && step.type === 'cross_exam' && (
                  <div className="cross-controls">
                    <button
                      id="btn-stmt-prev"
                      type="button"
                      className="pixel-nav-btn"
                      onClick={() => {
                        audio.playUiClick()
                        setFeedbackBanner(null)
                        setStatementIdx(
                          (i) => (i - 1 + step.statements.length) % step.statements.length,
                        )
                      }}
                    >
                      ◀ PREV
                    </button>

                    <button
                      id="btn-press-statement"
                      type="button"
                      className="pixel-press-btn"
                      onClick={handlePress}
                    >
                      <span>🔍 {theme.pressTerm.en}</span>
                      {arabicMode !== 'off' && (
                        <span className="btn-ar-sub" dir="rtl" lang="ar">
                          {arabicMode === 'fusha' ? theme.pressTerm.fusha : theme.pressTerm.egyptian}
                        </span>
                      )}
                    </button>

                    <button
                      id="btn-present-proof"
                      type="button"
                      className="pixel-cta-danger"
                      onClick={() => {
                        audio.playUiClick()
                        setFolioPresentMode(true)
                        setFolioOpen(true)
                        setUnreadFolioCount(0)
                      }}
                    >
                      <span>⚡ {theme.presentTerm.en}</span>
                      {arabicMode !== 'off' && (
                        <span className="btn-ar-sub" dir="rtl" lang="ar">
                          {arabicMode === 'fusha' ? theme.presentTerm.fusha : theme.presentTerm.egyptian}
                        </span>
                      )}
                    </button>

                    <button
                      id="btn-stmt-next"
                      type="button"
                      className="pixel-nav-btn"
                      onClick={() => {
                        audio.playUiClick()
                        setFeedbackBanner(null)
                        setStatementIdx((i) => (i + 1) % step.statements.length)
                      }}
                    >
                      NEXT ▶
                    </button>
                  </div>
                )}

                {/* 4. Final Showdown Controls */}
                {subPhase === 'showdown_stage' &&
                  step.type === 'showdown' &&
                  (() => {
                    const stage = step.stages[showdownStageIdx]
                    if (!stage) return null
                    if (stage.mode === 'choice' && stage.options) {
                      return (
                        <div className="choice-grid">
                          {stage.options.map((opt, idx) => (
                            <button
                              key={opt.id}
                              type="button"
                              className="pixel-choice-btn"
                              onClick={() => handleShowdownChoice(opt.id)}
                            >
                              <span className="choice-key">{idx + 1}</span>
                              <BilingualBlock text={opt.label} arabicMode={arabicMode} compact />
                            </button>
                          ))}
                        </div>
                      )
                    }
                    return (
                      <div className="showdown-present-wrap">
                        <button
                          id="btn-showdown-open-folio"
                          type="button"
                          className="pixel-cta-danger"
                          onClick={() => {
                            audio.playUiClick()
                            setFolioPresentMode(true)
                            setFolioOpen(true)
                          }}
                        >
                          ⚡ OPEN {theme.folioTerm.en.toUpperCase()} &amp; {theme.presentTerm.en}
                        </button>
                      </div>
                    )
                  })()}
              </div>
            </>
          )}
        </section>
      </main>

      {/* ARCHIVE FOLIO DRAWER / EVIDENCE PICKER */}
      <FolioDrawer
        open={folioOpen}
        presentMode={folioPresentMode}
        cards={episode.evidence}
        unlockedIds={unlockedEvidenceIds}
        arabicMode={arabicMode}
        theme={theme}
        onClose={() => {
          setFolioOpen(false)
          setFolioPresentMode(false)
        }}
        onPresentCard={handlePresentEvidence}
      />
    </div>
  )
}
