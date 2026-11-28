import React, { useMemo, useState } from 'react'
import { audio } from '../engine/audio'
import type {
  ArabicMode,
  BilingualText,
  BlueprintBuilderStep,
  DocumentInspectorStep,
  GlitchFixerStep,
  MistakeRecord,
  PrivacyRedactorStep,
  SortingDeskStep,
} from '../engine/types'
import { BilingualBlock } from './RichText'

export type MiniGameStep =
  | BlueprintBuilderStep
  | SortingDeskStep
  | PrivacyRedactorStep
  | GlitchFixerStep
  | DocumentInspectorStep

interface MiniGameStageProps {
  step: MiniGameStep
  arabicMode: ArabicMode
  isPrologue: boolean
  onMistake: (mistake: MistakeRecord) => void
  onTriggerShake: (shake?: boolean, flash?: boolean) => void
  onTriggerShout: (banner: BilingualText, onDone?: () => void) => void
  onComplete: (firstTryPerfect: boolean) => void
}

/* ==========================================================================
   1. BLUEPRINT BUILDER (Sequence Ordering OR Scenario-to-Method Matching)
   ========================================================================== */

const BlueprintBuilderGame: React.FC<{
  step: BlueprintBuilderStep
  arabicMode: ArabicMode
  isPrologue: boolean
  onMistake: (m: MistakeRecord) => void
  onTriggerShake: (shake?: boolean, flash?: boolean) => void
  onComplete: (perfect: boolean) => void
}> = ({ step, arabicMode, isPrologue, onMistake, onTriggerShake, onComplete }) => {
  // Sequence mode state
  const ordered = useMemo(() => step.orderedItems ?? [], [step.orderedItems])
  const initialPool = useMemo(() => {
    if (!step.orderedItems) return []
    const ids = step.scrambledOrder ?? step.orderedItems.map((i) => i.id)
    return ids
      .map((id) => step.orderedItems?.find((item) => item.id === id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
  }, [step.orderedItems, step.scrambledOrder])

  const [placedIds, setPlacedIds] = useState<string[]>([])
  const [matchIdx, setMatchIdx] = useState(0)
  const [matchSolved, setMatchSolved] = useState(false)
  const [combo, setCombo] = useState(0)
  const [hadMistake, setHadMistake] = useState(false)
  const [feedback, setFeedback] = useState<{ kind: 'good' | 'warn'; text: BilingualText } | null>(
    null,
  )
  const [sequenceDone, setSequenceDone] = useState(false)

  // Mode 1: Sequence Ordering
  if (step.mode === 'sequence') {
    const nextExpected = ordered[placedIds.length]
    const remaining = initialPool.filter((item) => !placedIds.includes(item.id))

    const handlePickCard = (id: string) => {
      if (sequenceDone || !nextExpected) return
      if (id === nextExpected.id) {
        const nextPlaced = [...placedIds, id]
        const nextCombo = combo + 1
        setPlacedIds(nextPlaced)
        setCombo(nextCombo)
        audio.playComboChime(nextCombo)
        setFeedback({
          kind: 'good',
          text: {
            en: `Locked Step ${nextPlaced.length}: ${nextExpected.label.en}!`,
            fusha: `تم تثبيت الخطوة ${nextPlaced.length}: ${nextExpected.label.fusha ?? nextExpected.label.en}!`,
            egyptian: `تمام! ثبّتنا الخطوة ${nextPlaced.length}: ${nextExpected.label.egyptian ?? nextExpected.label.en}!`,
          },
        })
        if (nextPlaced.length === ordered.length) {
          setSequenceDone(true)
          audio.playFolioChime()
        }
      } else {
        setCombo(0)
        setHadMistake(true)
        audio.playWrongBuzz()
        onTriggerShake(true, false)
        const picked = ordered.find((i) => i.id === id)
        const hint = step.sequenceWrongHint ?? {
          en: `Not quite yet! Think about what MUST happen at Step ${placedIds.length + 1} before "${picked?.label.en ?? ''}".`,
          fusha: `ليس الآن! فكّر فيما يجب أن يحدث في الخطوة ${placedIds.length + 1} قبل "${picked?.label.fusha ?? ''}".`,
          egyptian: `مش دلوقتي! فكّر إيه اللي لازم يحصل في الخطوة ${placedIds.length + 1} قبل "${picked?.label.egyptian ?? ''}".`,
        }
        setFeedback({ kind: 'warn', text: hint })
        if (!isPrologue) {
          onMistake({
            stepId: step.id,
            conceptTag: step.conceptTag,
            attemptedLabel: picked?.label ?? { en: id },
            hint,
          })
        }
      }
    }

    return (
      <div className="mg-board">
        <div className="mg-header-bar">
          <div className="mg-title-wrap">
            <span className="mg-pill">🧩 BLUEPRINT BUILDER</span>
            <BilingualBlock text={step.instruction} arabicMode={arabicMode} compact showBadge={false} />
          </div>
          <div className="mg-score-pills">
            <span className="mg-progress-pill">
              {placedIds.length} / {ordered.length}
            </span>
            {combo >= 2 && <span className="mg-combo-pill">★ COMBO x{combo}</span>}
          </div>
        </div>

        {/* Numbered Blueprint Slots */}
        <div className="bp-slots-row">
          {ordered.map((item, idx) => {
            const isFilled = idx < placedIds.length
            const isNext = idx === placedIds.length
            return (
              <div
                key={item.id}
                className={`bp-slot ${isFilled ? 'is-filled' : ''} ${isNext ? 'is-next' : ''}`}
              >
                <span className="bp-slot-num">{idx + 1}</span>
                {isFilled ? (
                  <div className="bp-slot-content">
                    <span className="bp-icon">{item.icon ?? '📌'}</span>
                    <BilingualBlock text={item.label} arabicMode={arabicMode} compact showBadge={false} />
                  </div>
                ) : (
                  <span className="bp-slot-placeholder">
                    {isNext ? 'TAP NEXT STEP ▾' : '···'}
                  </span>
                )}
              </div>
            )
          })}
        </div>

        {feedback && (
          <div className={`mg-feedback is-${feedback.kind}`} role="status">
            <span>{feedback.kind === 'good' ? '✓' : '💡'}</span>
            <BilingualBlock text={feedback.text} arabicMode={arabicMode} compact />
          </div>
        )}

        {/* Scrambled Pinboard Cards */}
        {!sequenceDone ? (
          <div className="bp-pool-grid">
            {remaining.map((item) => (
              <button
                key={item.id}
                type="button"
                className="bp-card-btn"
                onClick={() => handlePickCard(item.id)}
              >
                <span className="bp-card-icon">{item.icon ?? '📋'}</span>
                <div className="bp-card-text">
                  <BilingualBlock text={item.label} arabicMode={arabicMode} compact showBadge={false} />
                  {item.sublabel && (
                    <div className="bp-card-sub">
                      <BilingualBlock text={item.sublabel} arabicMode={arabicMode} compact showBadge={false} />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="mg-complete-bar">
            <button
              type="button"
              className="pixel-cta-primary"
              onClick={() => {
                audio.playUiClick()
                onComplete(!hadMistake)
              }}
            >
              ★ BLUEPRINT LOCKED — CONTINUE ▸
            </button>
          </div>
        )}
      </div>
    )
  }

  // Mode 2: Scenario-to-Method Matching
  const rounds = step.matchRounds ?? []
  const round = rounds[matchIdx]
  if (!round) return null

  const handlePickOption = (optId: string) => {
    if (matchSolved) return
    if (optId === round.correctOptionId) {
      const nextCombo = combo + 1
      setCombo(nextCombo)
      setMatchSolved(true)
      audio.playComboChime(nextCombo)
      setFeedback({ kind: 'good', text: round.explanation })
    } else {
      setCombo(0)
      setHadMistake(true)
      audio.playWrongBuzz()
      onTriggerShake(true, false)
      setFeedback({ kind: 'warn', text: round.wrongFeedback })
      if (!isPrologue) {
        const opt = round.options.find((o) => o.id === optId)
        onMistake({
          stepId: step.id,
          conceptTag: step.conceptTag,
          attemptedLabel: opt?.label ?? { en: optId },
          hint: round.wrongFeedback,
        })
      }
    }
  }

  const handleNextMatch = () => {
    audio.playUiClick()
    if (matchIdx + 1 < rounds.length) {
      setMatchIdx((i) => i + 1)
      setMatchSolved(false)
      setFeedback(null)
    } else {
      audio.playFolioChime()
      onComplete(!hadMistake)
    }
  }

  return (
    <div className="mg-board">
      <div className="mg-header-bar">
        <div className="mg-title-wrap">
          <span className="mg-pill">🔬 METHOD MATCHER</span>
          <BilingualBlock text={step.instruction} arabicMode={arabicMode} compact showBadge={false} />
        </div>
        <div className="mg-score-pills">
          <span className="mg-progress-pill">
            CASE {matchIdx + 1} / {rounds.length}
          </span>
          {combo >= 2 && <span className="mg-combo-pill">★ COMBO x{combo}</span>}
        </div>
      </div>

      <div className="bp-scenario-card">
        <span className="bp-scenario-tag">RESEARCH SCENARIO</span>
        <BilingualBlock text={round.scenario} arabicMode={arabicMode} />
      </div>

      {feedback && (
        <div className={`mg-feedback is-${feedback.kind}`} role="status">
          <span>{feedback.kind === 'good' ? '✓' : '💡'}</span>
          <BilingualBlock text={feedback.text} arabicMode={arabicMode} compact />
        </div>
      )}

      {!matchSolved ? (
        <div className="bp-match-options">
          {round.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className="bp-method-btn"
              onClick={() => handlePickOption(opt.id)}
            >
              <span className="bp-method-icon">{opt.icon ?? '⚡'}</span>
              <BilingualBlock text={opt.label} arabicMode={arabicMode} compact showBadge={false} />
            </button>
          ))}
        </div>
      ) : (
        <div className="mg-complete-bar">
          <button type="button" className="pixel-cta-primary" onClick={handleNextMatch}>
            {matchIdx + 1 < rounds.length ? 'NEXT SCENARIO ▸' : '★ ALL MATCHED — CONTINUE ▸'}
          </button>
        </div>
      )}
    </div>
  )
}

/* ==========================================================================
   2. ARCHIVE SORTING DESK (Slide Cards Into Color-Coded Trays)
   ========================================================================== */

const SortingDeskGame: React.FC<{
  step: SortingDeskStep
  arabicMode: ArabicMode
  isPrologue: boolean
  onMistake: (m: MistakeRecord) => void
  onTriggerShake: (shake?: boolean, flash?: boolean) => void
  onComplete: (perfect: boolean) => void
}> = ({ step, arabicMode, isPrologue, onMistake, onTriggerShake, onComplete }) => {
  const [itemIdx, setItemIdx] = useState(0)
  const [combo, setCombo] = useState(0)
  const [hadMistake, setHadMistake] = useState(false)
  const [trayCounts, setTrayCounts] = useState<Record<string, number>>({})
  const [bouncedTrayId, setBouncedTrayId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<{ kind: 'good' | 'warn'; text: BilingualText } | null>(
    null,
  )
  const [isFinished, setIsFinished] = useState(false)

  const currentItem = step.items[itemIdx]

  const handleSort = (trayId: string) => {
    if (isFinished || !currentItem) return
    if (trayId === currentItem.correctTrayId) {
      const nextCombo = combo + 1
      setCombo(nextCombo)
      audio.playComboChime(nextCombo)
      setTrayCounts((prev) => ({ ...prev, [trayId]: (prev[trayId] ?? 0) + 1 }))
      setFeedback({ kind: 'good', text: currentItem.correctNote })
      if (itemIdx + 1 < step.items.length) {
        setItemIdx((i) => i + 1)
      } else {
        setIsFinished(true)
        audio.playFolioChime()
      }
    } else {
      setCombo(0)
      setHadMistake(true)
      setBouncedTrayId(trayId)
      window.setTimeout(() => setBouncedTrayId(null), 420)
      audio.playWrongBuzz()
      onTriggerShake(true, false)
      setFeedback({ kind: 'warn', text: currentItem.wrongHint })
      if (!isPrologue) {
        onMistake({
          stepId: step.id,
          conceptTag: step.conceptTag,
          attemptedLabel: currentItem.title,
          hint: currentItem.wrongHint,
        })
      }
    }
  }

  return (
    <div className="mg-board">
      <div className="mg-header-bar">
        <div className="mg-title-wrap">
          <span className="mg-pill">🗂 ARCHIVE SORTING DESK</span>
          <BilingualBlock text={step.instruction} arabicMode={arabicMode} compact showBadge={false} />
        </div>
        <div className="mg-score-pills">
          <span className="mg-progress-pill">
            {isFinished ? step.items.length : itemIdx} / {step.items.length} FILED
          </span>
          {combo >= 2 && <span className="mg-combo-pill">🔥 STREAK x{combo}</span>}
        </div>
      </div>

      {/* Active Index Card Sliding onto Desk */}
      {!isFinished && currentItem ? (
        <div key={currentItem.id} className="sort-active-card">
          <div className="sort-card-stamp">ITEM #{itemIdx + 1} · TAP A TRAY BELOW TO FILE</div>
          <div className="sort-card-title">
            <BilingualBlock text={currentItem.title} arabicMode={arabicMode} showBadge={false} />
          </div>
          <div className="sort-card-detail">
            <BilingualBlock text={currentItem.detail} arabicMode={arabicMode} compact />
          </div>
        </div>
      ) : (
        <div className="sort-done-banner">
          <span>★ ALL {step.items.length} SOURCES PROPERLY ARCHIVED!</span>
        </div>
      )}

      {feedback && (
        <div className={`mg-feedback is-${feedback.kind}`} role="status">
          <span>{feedback.kind === 'good' ? '✓' : '↩'}</span>
          <BilingualBlock text={feedback.text} arabicMode={arabicMode} compact />
        </div>
      )}

      {/* Wooden Archive Trays */}
      <div className="sort-trays-grid">
        {step.trays.map((tray) => (
          <button
            key={tray.id}
            type="button"
            disabled={isFinished}
            className={`sort-tray-btn tray-${tray.color} ${bouncedTrayId === tray.id ? 'is-bounced' : ''}`}
            onClick={() => handleSort(tray.id)}
          >
            <div className="tray-top-row">
              <span className="tray-icon">{tray.icon}</span>
              <span className="tray-count">{trayCounts[tray.id] ?? 0}</span>
            </div>
            <div className="tray-label">
              <BilingualBlock text={tray.label} arabicMode={arabicMode} compact showBadge={false} />
            </div>
            <div className="tray-sublabel">
              <BilingualBlock text={tray.sublabel} arabicMode={arabicMode} compact showBadge={false} />
            </div>
          </button>
        ))}
      </div>

      {isFinished && (
        <div className="mg-complete-bar">
          <button
            type="button"
            className="pixel-cta-primary"
            onClick={() => {
              audio.playUiClick()
              onComplete(!hadMistake)
            }}
          >
            ★ ARCHIVE SORTED — CONTINUE ▸
          </button>
        </div>
      )}
    </div>
  )
}

/* ==========================================================================
   3. BLACK-MARKER PRIVACY REDACTOR (Censor Personal Identifiers!)
   ========================================================================== */

const PrivacyRedactorGame: React.FC<{
  step: PrivacyRedactorStep
  arabicMode: ArabicMode
  isPrologue: boolean
  onMistake: (m: MistakeRecord) => void
  onTriggerShake: (shake?: boolean, flash?: boolean) => void
  onComplete: (perfect: boolean) => void
}> = ({ step, arabicMode, isPrologue, onMistake, onTriggerShake, onComplete }) => {
  const totalPrivate = useMemo(
    () => step.tokens.filter((t) => t.isPrivate).length,
    [step.tokens],
  )
  const [redactedIds, setRedactedIds] = useState<string[]>([])
  const [warnedId, setWarnedId] = useState<string | null>(null)
  const [hadMistake, setHadMistake] = useState(false)
  const [feedback, setFeedback] = useState<{ kind: 'good' | 'warn'; text: BilingualText } | null>(
    null,
  )

  const allRedacted = redactedIds.length === totalPrivate

  const handleTapToken = (tokenId: string) => {
    const token = step.tokens.find((t) => t.id === tokenId)
    if (!token || redactedIds.includes(tokenId)) return

    if (token.isPrivate) {
      const next = [...redactedIds, tokenId]
      setRedactedIds(next)
      audio.playMarkerSwipe()
      setFeedback({ kind: 'good', text: token.feedback })
      if (next.length === totalPrivate) {
        audio.playFolioChime()
      }
    } else {
      setHadMistake(true)
      setWarnedId(tokenId)
      window.setTimeout(() => setWarnedId(null), 500)
      audio.playWrongBuzz()
      onTriggerShake(true, false)
      setFeedback({ kind: 'warn', text: token.feedback })
      if (!isPrologue) {
        onMistake({
          stepId: step.id,
          conceptTag: step.conceptTag,
          attemptedLabel: token.label,
          hint: token.feedback,
        })
      }
    }
  }

  return (
    <div className="mg-board">
      <div className="mg-header-bar">
        <div className="mg-title-wrap">
          <span className="mg-pill">🖍 PRIVACY REDACTOR</span>
          <BilingualBlock text={step.instruction} arabicMode={arabicMode} compact showBadge={false} />
        </div>
        <div className="mg-score-pills">
          <span className="mg-progress-pill">
            {redactedIds.length} / {totalPrivate} REDACTED
          </span>
        </div>
      </div>

      {/* Physical Parchment Field Transcript */}
      <div className="redactor-sheet">
        <div className="redactor-sheet-top">
          <span className="redactor-code">{step.documentCode}</span>
          <span className="redactor-marker-badge">🖍 BLACK MARKER EQUIPPED</span>
        </div>
        <div className="redactor-sheet-title">
          <BilingualBlock text={step.documentTitle} arabicMode={arabicMode} compact showBadge={false} />
        </div>
        <div className="redactor-intro">
          <BilingualBlock text={step.excerptIntro} arabicMode={arabicMode} compact />
        </div>

        <div className="redactor-fields-grid">
          {step.tokens.map((tok) => {
            const isRedacted = redactedIds.includes(tok.id)
            const isWarned = warnedId === tok.id
            return (
              <button
                key={tok.id}
                type="button"
                className={`redactor-chip ${isRedacted ? 'is-redacted' : ''} ${isWarned ? 'is-warned' : ''}`}
                onClick={() => handleTapToken(tok.id)}
              >
                <span className="redactor-field-label">
                  <BilingualBlock text={tok.label} arabicMode={arabicMode} compact showBadge={false} />
                </span>
                <span className="redactor-field-val">
                  {isRedacted ? (
                    <span className="redacted-bar">████████ [REDACTED]</span>
                  ) : (
                    <BilingualBlock text={tok.value} arabicMode={arabicMode} compact showBadge={false} />
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {feedback && (
        <div className={`mg-feedback is-${feedback.kind}`} role="status">
          <span>{feedback.kind === 'good' ? '🖍' : '🛡'}</span>
          <BilingualBlock text={feedback.text} arabicMode={arabicMode} compact />
        </div>
      )}

      {allRedacted && (
        <div className="mg-complete-bar">
          <button
            type="button"
            className="pixel-cta-primary"
            onClick={() => {
              audio.playStampThud()
              onComplete(!hadMistake)
            }}
          >
            🔒 FILE ANONYMIZED — SEAL &amp; CONTINUE ▸
          </button>
        </div>
      )}
    </div>
  )
}

/* ==========================================================================
   4. SPOT & FIX THE GLITCH (Tap the Broken Word & Flip to the Right Concept)
   ========================================================================== */

const GlitchFixerGame: React.FC<{
  step: GlitchFixerStep
  arabicMode: ArabicMode
  isPrologue: boolean
  onMistake: (m: MistakeRecord) => void
  onTriggerShake: (shake?: boolean, flash?: boolean) => void
  onComplete: (perfect: boolean) => void
}> = ({ step, arabicMode, isPrologue, onMistake, onTriggerShake, onComplete }) => {
  const [roundIdx, setRoundIdx] = useState(0)
  const [glitchFound, setGlitchFound] = useState(false)
  const [fixedReplacement, setFixedReplacement] = useState<BilingualText | null>(null)
  const [wrongTokenId, setWrongTokenId] = useState<string | null>(null)
  const [hadMistake, setHadMistake] = useState(false)
  const [feedback, setFeedback] = useState<{ kind: 'good' | 'warn'; text: BilingualText } | null>(
    null,
  )

  const round = step.rounds[roundIdx]
  if (!round) return null

  const handleTapToken = (tokId: string, isGlitch?: boolean) => {
    if (glitchFound || fixedReplacement) return
    if (isGlitch) {
      audio.playPressSting()
      setGlitchFound(true)
      setFeedback({
        kind: 'good',
        text: {
          en: 'Glitch caught! Now pick the true concept below to repair the statement.',
          fusha: 'أمسكت بالخلل! اختر الآن المفهوم الصحيح أدناه لإصلاح العبارة.',
          egyptian: 'مسكت الغلطة! اختار بقى المفهوم الصح تحت عشان نصلّح الجملة.',
        },
      })
    } else {
      setHadMistake(true)
      setWrongTokenId(tokId)
      window.setTimeout(() => setWrongTokenId(null), 400)
      audio.playWrongBuzz()
      onTriggerShake(true, false)
      const hint: BilingualText = {
        en: 'That part of the sentence is actually accurate! Look for the single highlighted phrase that breaks the rule.',
        fusha: 'هذا الجزء من العبارة صحيح فعلاً! ابحث عن العبارة المظلّلة التي تخالف القاعدة.',
        egyptian: 'الجزء ده من الجملة صح فعلاً! دوّر على الكلمة المظلّلة اللي بتبوظ القاعدة.',
      }
      setFeedback({ kind: 'warn', text: hint })
      if (!isPrologue) {
        onMistake({
          stepId: step.id,
          conceptTag: round.conceptTag,
          attemptedLabel: { en: tokId },
          hint,
        })
      }
    }
  }

  const handlePickReplacement = (repId: string) => {
    if (!glitchFound || fixedReplacement) return
    const rep = round.replacements.find((r) => r.id === repId)
    if (!rep) return
    if (rep.isCorrect) {
      audio.playComboChime(roundIdx + 2)
      setFixedReplacement(rep.label)
      setFeedback({ kind: 'good', text: round.fixedExplanation })
    } else {
      setHadMistake(true)
      audio.playWrongBuzz()
      onTriggerShake(true, false)
      const hint = rep.wrongFeedback ?? {
        en: 'Not quite — check the exact meaning of the term and try another fix!',
        fusha: 'ليس تماماً — راجع المعنى الدقيق للمصطلح وجرّب خياراً آخر!',
        egyptian: 'مش بالظبط — راجع معنى المصطلح وجرّب اختيار تاني!',
      }
      setFeedback({ kind: 'warn', text: hint })
      if (!isPrologue) {
        onMistake({
          stepId: step.id,
          conceptTag: round.conceptTag,
          attemptedLabel: rep.label,
          hint,
        })
      }
    }
  }

  const handleNext = () => {
    audio.playUiClick()
    if (roundIdx + 1 < step.rounds.length) {
      setRoundIdx((i) => i + 1)
      setGlitchFound(false)
      setFixedReplacement(null)
      setFeedback(null)
    } else {
      audio.playFolioChime()
      onComplete(!hadMistake)
    }
  }

  return (
    <div className="mg-board">
      <div className="mg-header-bar">
        <div className="mg-title-wrap">
          <span className="mg-pill">🔧 SPOT &amp; FIX THE GLITCH</span>
          <BilingualBlock text={step.instruction} arabicMode={arabicMode} compact showBadge={false} />
        </div>
        <div className="mg-score-pills">
          <span className="mg-progress-pill">
            CLAIM {roundIdx + 1} / {step.rounds.length}
          </span>
        </div>
      </div>

      {/* Retro Verification Terminal */}
      <div className={`glitch-terminal ${fixedReplacement ? 'is-repaired' : ''}`}>
        <div className="glitch-terminal-label">
          {fixedReplacement
            ? '✓ STATEMENT REPAIRED'
            : glitchFound
              ? '⚡ GLITCH ISOLATED — SELECT REPLACEMENT'
              : '⚠ TAP THE BROKEN PHRASE IN THIS CLAIM'}
        </div>

        <div className="glitch-sentence-en">
          {round.tokens.map((tok) => {
            const isRepairedToken = Boolean(tok.isGlitch && fixedReplacement)
            const isSelectedGlitch = Boolean(tok.isGlitch && glitchFound && !fixedReplacement)
            return (
              <button
                key={tok.id}
                type="button"
                className={`glitch-token ${isSelectedGlitch ? 'is-glitch-active' : ''} ${
                  isRepairedToken ? 'is-fixed' : ''
                } ${wrongTokenId === tok.id ? 'is-wrong' : ''}`}
                onClick={() => handleTapToken(tok.id, tok.isGlitch)}
              >
                {isRepairedToken && fixedReplacement ? fixedReplacement.en : tok.text.en}
              </button>
            )
          })}
        </div>

        {arabicMode !== 'off' && (
          <div className="glitch-sentence-ar" dir="rtl" lang="ar">
            {round.tokens.map((tok) => {
              const isRepairedToken = Boolean(tok.isGlitch && fixedReplacement)
              const isSelectedGlitch = Boolean(tok.isGlitch && glitchFound && !fixedReplacement)
              const arText = isRepairedToken && fixedReplacement
                ? (arabicMode === 'fusha' ? fixedReplacement.fusha : fixedReplacement.egyptian) ??
                  fixedReplacement.en
                : (arabicMode === 'fusha' ? tok.text.fusha : tok.text.egyptian) ?? tok.text.en
              return (
                <button
                  key={`${tok.id}-ar`}
                  type="button"
                  className={`glitch-token is-ar ${isSelectedGlitch ? 'is-glitch-active' : ''} ${
                    isRepairedToken ? 'is-fixed' : ''
                  }`}
                  onClick={() => handleTapToken(tok.id, tok.isGlitch)}
                >
                  {arText}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {feedback && (
        <div className={`mg-feedback is-${feedback.kind}`} role="status">
          <span>{feedback.kind === 'good' ? '✓' : '💡'}</span>
          <BilingualBlock text={feedback.text} arabicMode={arabicMode} compact />
        </div>
      )}

      {/* Replacement Chips */}
      {glitchFound && !fixedReplacement && (
        <div className="glitch-replacements">
          {round.replacements.map((rep) => (
            <button
              key={rep.id}
              type="button"
              className="glitch-fix-btn"
              onClick={() => handlePickReplacement(rep.id)}
            >
              <span className="fix-arrow">↻</span>
              <BilingualBlock text={rep.label} arabicMode={arabicMode} compact showBadge={false} />
            </button>
          ))}
        </div>
      )}

      {fixedReplacement && (
        <div className="mg-complete-bar">
          <button type="button" className="pixel-cta-primary" onClick={handleNext}>
            {roundIdx + 1 < step.rounds.length ? 'NEXT CLAIM ▸' : '★ ALL GLITCHES FIXED — CONTINUE ▸'}
          </button>
        </div>
      )}
    </div>
  )
}

/* ==========================================================================
   5. "PAPERS, PLEASE" DOCUMENT INSPECTOR (Red-Pen Highlight + Rubber Stamp!)
   ========================================================================== */

const DocumentInspectorGame: React.FC<{
  step: DocumentInspectorStep
  arabicMode: ArabicMode
  isPrologue: boolean
  onMistake: (m: MistakeRecord) => void
  onTriggerShake: (shake?: boolean, flash?: boolean) => void
  onTriggerShout: (banner: BilingualText, onDone?: () => void) => void
  onComplete: (perfect: boolean) => void
}> = ({
  step,
  arabicMode,
  isPrologue,
  onMistake,
  onTriggerShake,
  onTriggerShout,
  onComplete,
}) => {
  const [docIdx, setDocIdx] = useState(0)
  const [flaggedIds, setFlaggedIds] = useState<string[]>([])
  const [stampedVerdict, setStampedVerdict] = useState<'approve' | 'reject' | null>(null)
  const [hadMistake, setHadMistake] = useState(false)
  const [feedback, setFeedback] = useState<{ kind: 'good' | 'warn'; text: BilingualText } | null>(
    null,
  )

  const doc = step.documents[docIdx]
  if (!doc) return null

  const redFlagIds = doc.clauses.filter((c) => c.isRedFlag).map((c) => c.id)
  const foundRedFlags = flaggedIds.filter((id) => redFlagIds.includes(id))

  const handleToggleClause = (clauseId: string) => {
    if (stampedVerdict) return
    const clause = doc.clauses.find((c) => c.id === clauseId)
    if (!clause) return

    if (flaggedIds.includes(clauseId)) {
      audio.playUiClick()
      setFlaggedIds((prev) => prev.filter((id) => id !== clauseId))
      return
    }

    if (clause.isRedFlag) {
      audio.playPressSting()
      setFlaggedIds((prev) => [...prev, clauseId])
      setFeedback({ kind: 'good', text: clause.flagNote })
    } else {
      audio.playUiClick()
      setFeedback({ kind: 'warn', text: clause.flagNote })
    }
  }

  const handleStamp = (verdict: 'approve' | 'reject') => {
    if (stampedVerdict) return

    // If rejecting, make sure player circled all red-flag clauses first!
    if (verdict === 'reject' && doc.correctVerdict === 'reject' && foundRedFlags.length < redFlagIds.length) {
      audio.playWrongBuzz()
      onTriggerShake(true, false)
      setFeedback({ kind: 'warn', text: doc.missingFlagsHint })
      return
    }

    if (verdict === doc.correctVerdict) {
      audio.playStampThud()
      setStampedVerdict(verdict)
      setFeedback({ kind: 'good', text: doc.successNote })
      onTriggerShout(doc.shoutText)
    } else {
      setHadMistake(true)
      audio.playWrongBuzz()
      onTriggerShake(true, false)
      setFeedback({ kind: 'warn', text: doc.wrongVerdictHint })
      if (!isPrologue) {
        onMistake({
          stepId: step.id,
          conceptTag: step.conceptTag,
          attemptedLabel: {
            en: verdict === 'approve' ? 'Stamped APPROVED' : 'Stamped REJECTED',
          },
          hint: doc.wrongVerdictHint,
        })
      }
    }
  }

  const handleNextDoc = () => {
    audio.playUiClick()
    if (docIdx + 1 < step.documents.length) {
      setDocIdx((i) => i + 1)
      setFlaggedIds([])
      setStampedVerdict(null)
      setFeedback(null)
    } else {
      audio.playFolioChime()
      onComplete(!hadMistake)
    }
  }

  return (
    <div className="mg-board">
      <div className="mg-header-bar">
        <div className="mg-title-wrap">
          <span className={`mg-pill ${!isPrologue ? 'is-trial-pill' : ''}`}>
            🖋 DOCUMENT INSPECTOR
          </span>
          <BilingualBlock text={step.instruction} arabicMode={arabicMode} compact showBadge={false} />
        </div>
        <div className="mg-score-pills">
          <span className="mg-progress-pill">
            DOC {docIdx + 1} / {step.documents.length}
          </span>
          {redFlagIds.length > 0 && (
            <span className="mg-flags-pill">
              🚩 {foundRedFlags.length} / {redFlagIds.length} RED FLAGS
            </span>
          )}
        </div>
      </div>

      {/* Physical Parchment Document with Rubber Stamp Overlay */}
      <div className={`inspector-paper ${stampedVerdict ? `is-stamped-${stampedVerdict}` : ''}`}>
        <div className="inspector-paper-top">
          <span className="inspector-code">{doc.stampCode}</span>
          <span className="inspector-pen-tag">🖊 TAP SUSPICIOUS LINES TO CIRCLE IN RED</span>
        </div>

        <div className="inspector-doc-header">
          <div className="inspector-doc-title">
            <BilingualBlock text={doc.headerTitle} arabicMode={arabicMode} compact showBadge={false} />
          </div>
          <div className="inspector-doc-sender">
            <BilingualBlock text={doc.senderLine} arabicMode={arabicMode} compact showBadge={false} />
          </div>
        </div>

        <div className="inspector-clauses">
          {doc.clauses.map((clause) => {
            const isFlagged = flaggedIds.includes(clause.id)
            return (
              <button
                key={clause.id}
                type="button"
                className={`inspector-clause-btn ${isFlagged ? 'is-red-circled' : ''}`}
                onClick={() => handleToggleClause(clause.id)}
              >
                <span className="clause-num">{clause.clauseNumber}</span>
                <div className="clause-text">
                  <BilingualBlock text={clause.text} arabicMode={arabicMode} compact />
                </div>
                {isFlagged && <span className="clause-flag-mark">🚩 FLAGGED</span>}
              </button>
            )
          })}
        </div>

        {/* Slammed Rubber Stamp Graphic */}
        {stampedVerdict && (
          <div className={`rubber-stamp-overlay stamp-${stampedVerdict}`} aria-live="polite">
            <span>{stampedVerdict === 'approve' ? '✓ APPROVED' : '✕ REJECTED'}</span>
          </div>
        )}
      </div>

      {feedback && (
        <div className={`mg-feedback is-${feedback.kind}`} role="status">
          <span>{feedback.kind === 'good' ? '🖋' : '⚠'}</span>
          <BilingualBlock text={feedback.text} arabicMode={arabicMode} compact />
        </div>
      )}

      {/* Rubber Stamp Desk Controls */}
      {!stampedVerdict ? (
        <div className="stamp-actions-row">
          <button
            type="button"
            className="stamp-btn is-approve"
            onClick={() => handleStamp('approve')}
          >
            <span className="stamp-btn-icon">✓</span>
            <span>STAMP APPROVED</span>
          </button>
          <button
            type="button"
            className="stamp-btn is-reject"
            onClick={() => handleStamp('reject')}
          >
            <span className="stamp-btn-icon">✕</span>
            <span>STAMP REJECTED</span>
          </button>
        </div>
      ) : (
        <div className="mg-complete-bar">
          <button type="button" className="pixel-cta-primary" onClick={handleNextDoc}>
            {docIdx + 1 < step.documents.length
              ? 'NEXT DOCUMENT ▸'
              : '★ AUDIT STAMPED — CONTINUE ▸'}
          </button>
        </div>
      )}
    </div>
  )
}

/* ==========================================================================
   MASTER MINI-GAME ROUTER
   ========================================================================== */

export const MiniGameStage: React.FC<MiniGameStageProps> = ({
  step,
  arabicMode,
  isPrologue,
  onMistake,
  onTriggerShake,
  onTriggerShout,
  onComplete,
}) => {
  switch (step.type) {
    case 'blueprint_builder':
      return (
        <BlueprintBuilderGame
          key={step.id}
          step={step}
          arabicMode={arabicMode}
          isPrologue={isPrologue}
          onMistake={onMistake}
          onTriggerShake={onTriggerShake}
          onComplete={onComplete}
        />
      )
    case 'sorting_desk':
      return (
        <SortingDeskGame
          key={step.id}
          step={step}
          arabicMode={arabicMode}
          isPrologue={isPrologue}
          onMistake={onMistake}
          onTriggerShake={onTriggerShake}
          onComplete={onComplete}
        />
      )
    case 'privacy_redactor':
      return (
        <PrivacyRedactorGame
          key={step.id}
          step={step}
          arabicMode={arabicMode}
          isPrologue={isPrologue}
          onMistake={onMistake}
          onTriggerShake={onTriggerShake}
          onComplete={onComplete}
        />
      )
    case 'glitch_fixer':
      return (
        <GlitchFixerGame
          key={step.id}
          step={step}
          arabicMode={arabicMode}
          isPrologue={isPrologue}
          onMistake={onMistake}
          onTriggerShake={onTriggerShake}
          onComplete={onComplete}
        />
      )
    case 'document_inspector':
      return (
        <DocumentInspectorGame
          key={step.id}
          step={step}
          arabicMode={arabicMode}
          isPrologue={isPrologue}
          onMistake={onMistake}
          onTriggerShake={onTriggerShake}
          onTriggerShout={onTriggerShout}
          onComplete={onComplete}
        />
      )
  }
}
