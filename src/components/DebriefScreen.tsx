import React, { useEffect } from 'react'
import { audio } from '../engine/audio'
import type {
  ArabicMode,
  DifficultyMode,
  EpisodeData,
  MistakeRecord,
  ThemeTokens,
} from '../engine/types'
import { ArabicToggles } from './ArabicToggles'
import { PixelIcon, StudyDiagram } from './Diagrams'
import { BilingualBlock, FormulaBlock } from './RichText'

interface DebriefScreenProps {
  episode: EpisodeData
  theme: ThemeTokens
  difficulty: DifficultyMode
  arabicMode: ArabicMode
  credibility: number
  maxCredibility: number
  correctFirstTryCount: number
  totalChallengesCount: number
  mistakes: MistakeRecord[]
  onChangeArabicMode: (mode: ArabicMode) => void
  onReplay: (mode: DifficultyMode) => void
  onReturnTitle: () => void
}

export const DebriefScreen: React.FC<DebriefScreenProps> = ({
  episode,
  theme,
  difficulty,
  arabicMode,
  credibility,
  maxCredibility,
  correctFirstTryCount,
  totalChallengesCount,
  mistakes,
  onChangeArabicMode,
  onReplay,
  onReturnTitle,
}) => {
  useEffect(() => {
    audio.setBgmTrack('title')
    audio.playVictoryFanfare()
  }, [])

  const accuracy =
    totalChallengesCount > 0
      ? Math.round((correctFirstTryCount / totalChallengesCount) * 100)
      : 100

  const rank =
    accuracy >= 90 && mistakes.length <= 1
      ? 'S'
      : accuracy >= 75
        ? 'A'
        : accuracy >= 55
          ? 'B'
          : 'C'

  const rankTitle =
    rank === 'S'
      ? 'GRAND LEXICON SCHOLAR'
      : rank === 'A'
        ? 'SENIOR PEER REVIEWER'
        : rank === 'B'
          ? 'CERTIFIED AUDITOR'
          : 'APPRENTICE REVIEWER'

  const mentor = episode.cast[episode.debriefSummary.speakerId]
  const mentorImg = mentor?.sprites.confident ?? mentor?.sprites.neutral

  return (
    <main className="debrief-screen" aria-label="Study Debrief and Cheat Sheet">
      {/* Top Bar */}
      <header className="debrief-topbar no-print">
        <button
          type="button"
          className="pixel-icon-btn"
          onClick={() => {
            audio.playUiClick()
            onReturnTitle()
          }}
        >
          ◀ TITLE MENU
        </button>

        <div className="debrief-topbar-right">
          <ArabicToggles
            subjectLanguage={episode.subjectLanguage}
            arabicMode={arabicMode}
            onChange={onChangeArabicMode}
            compact
          />
          <button
            id="btn-print-cheatsheet"
            type="button"
            className="pixel-folio-btn"
            onClick={() => {
              audio.playUiClick()
              window.print()
            }}
          >
            🖨 PRINT CHEAT SHEET
          </button>
        </div>
      </header>

      <div className="debrief-content">
        {/* Certification Hero Banner */}
        <section className="debrief-hero">
          <div className="debrief-rank-seal" aria-label={`Final Rank ${rank}`}>
            <span className="rank-kicker">RANK</span>
            <span className="rank-letter">{rank}</span>
          </div>

          <div className="debrief-hero-info">
            <span className="case-chip">CASE CLOSED · {episode.courseBadge}</span>
            <h1 className="debrief-title">
              <BilingualBlock text={episode.debriefSummary.heading} arabicMode={arabicMode} />
            </h1>
            <p className="debrief-rank-title">{rankTitle}</p>

            <div className="debrief-stats-grid">
              <div className="stat-box">
                <span className="stat-label">FIRST-TRY ACCURACY</span>
                <span className="stat-value">{accuracy}%</span>
              </div>
              <div className="stat-box">
                <span className="stat-label">CHALLENGES CLEARED</span>
                <span className="stat-value">
                  {correctFirstTryCount} / {Math.max(1, totalChallengesCount)}
                </span>
              </div>
              <div className="stat-box">
                <span className="stat-label">{theme.credibilityTerm.en}</span>
                <span className="stat-value">
                  {difficulty === 'exam' ? `${credibility} / ${maxCredibility}` : '∞ STUDY'}
                </span>
              </div>
              <div className="stat-box">
                <span className="stat-label">STUDY CARDS MASTERED</span>
                <span className="stat-value">{episode.evidence.length}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Mentor Closing Quote */}
        {mentor && (
          <section className="debrief-quote-card">
            {mentorImg && (
              <img
                src={mentorImg}
                alt={mentor.name.en}
                className="debrief-mentor-avatar"
                draggable={false}
              />
            )}
            <div className="debrief-quote-body">
              <div className="debrief-mentor-name">{mentor.name.en}</div>
              <BilingualBlock text={episode.debriefSummary.closingQuote} arabicMode={arabicMode} />
            </div>
          </section>
        )}

        {/* Missed / Tricky Concepts Review */}
        <section className="debrief-section">
          <h2 className="debrief-section-heading">
            {mistakes.length === 0 ? '★ FLAWLESS AUDIT — ZERO MISTAKES!' : '⚠ TRICKY CONCEPTS TO REVIEW'}
          </h2>
          {mistakes.length === 0 ? (
            <p className="debrief-perfect-msg">
              You nailed every contradiction and synthesis deduction on the first try! Use the complete Master Study Cheat Sheet below for quick exam revision.
            </p>
          ) : (
            <div className="mistake-list">
              {mistakes.map((m, idx) => (
                <article key={`${m.stepId}-${idx}`} className="mistake-card">
                  <div className="mistake-concept">
                    <BilingualBlock text={m.conceptTag} arabicMode={arabicMode} compact />
                  </div>
                  <div className="mistake-attempted">
                    Tried: <strong>{m.attemptedLabel.en}</strong>
                  </div>
                  <div className="mistake-takeaway">
                    <BilingualBlock text={m.hint} arabicMode={arabicMode} compact />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Complete Master Study Cheat Sheet */}
        <section className="debrief-section">
          <div className="cheatsheet-header-row">
            <div>
              <h2 className="debrief-section-heading">
                📜 MASTER STUDY CHEAT SHEET — {episode.subtitle.en.toUpperCase()}
              </h2>
              <p className="cheatsheet-sub">
                100% of Lecture 1 &amp; Lecture 2 organized into bite-sized exam reference cards.
              </p>
            </div>
          </div>

          <div className="cheatsheet-grid">
            {episode.evidence.map((card) => (
              <article key={card.id} className="cheatsheet-card">
                <header className="cheatsheet-card-head">
                  <PixelIcon icon={card.icon} size={30} />
                  <div>
                    <span className="folio-cat-pill-inline">{card.category.en}</span>
                    <h3 className="cheatsheet-card-title">
                      <BilingualBlock text={card.title} arabicMode={arabicMode} compact />
                    </h3>
                  </div>
                </header>

                <div className="cheatsheet-summary">
                  <BilingualBlock text={card.summary} arabicMode={arabicMode} compact />
                </div>

                {card.diagramId && <StudyDiagram diagramId={card.diagramId} />}
                {card.formula && <FormulaBlock formula={card.formula} />}

                <ul className="folio-keypoints">
                  {card.keyPoints.map((kp, i) => (
                    <li key={i} className="folio-keypoint-item">
                      <BilingualBlock text={kp} arabicMode={arabicMode} compact />
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Replay CTA Bar */}
        <section className="debrief-actions no-print">
          <button
            id="btn-replay-exam"
            type="button"
            className="pixel-cta-primary"
            onClick={() => {
              audio.playShoutImpact()
              onReplay('exam')
            }}
          >
            ★ REPLAY IN EXAM MODE
          </button>
          <button
            id="btn-replay-study"
            type="button"
            className="pixel-cta-secondary"
            onClick={() => {
              audio.playUiClick()
              onReplay('study')
            }}
          >
            ∞ REPLAY IN STUDY MODE
          </button>
        </section>
      </div>
    </main>
  )
}
