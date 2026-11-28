import React, { useEffect, useState } from 'react'
import { audio } from '../engine/audio'
import type { ArabicMode, EpisodeData } from '../engine/types'
import { ArabicToggles } from './ArabicToggles'
import { BilingualBlock } from './RichText'

interface IntroSequenceProps {
  episode: EpisodeData
  arabicMode: ArabicMode
  onChangeArabicMode: (mode: ArabicMode) => void
  onComplete: () => void
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({
  episode,
  arabicMode,
  onChangeArabicMode,
  onComplete,
}) => {
  const { intro } = episode
  const bgUrl = episode.backgrounds[intro.backgroundId]
  const [phase, setPhase] = useState<'stamp' | 'beats' | 'title_slam'>('stamp')
  const [stampChars, setStampChars] = useState(0)
  const [beatIdx, setBeatIdx] = useState(0)
  const [visibleBeatChars, setVisibleBeatChars] = useState(0)

  const fullStamp = `${intro.timeStamp}\n${intro.locationStamp}\n${intro.archiveCode}`

  // Phase 1: Green/amber retro typewriter location stamp
  useEffect(() => {
    if (phase !== 'stamp') return
    if (stampChars < fullStamp.length) {
      const t = window.setTimeout(() => {
        setStampChars((c) => c + 1)
        if (fullStamp[stampChars] !== ' ' && fullStamp[stampChars] !== '\n') {
          audio.playStampTick()
        }
      }, 28)
      return () => window.clearTimeout(t)
    }
    const hold = window.setTimeout(() => {
      setPhase('beats')
      setBeatIdx(0)
      setVisibleBeatChars(0)
    }, 850)
    return () => window.clearTimeout(hold)
  }, [phase, stampChars, fullStamp])

  // Phase 2: Typewriter story beats over atmospheric pixel-art scene reveal
  const currentBeat = intro.beats[beatIdx]
  useEffect(() => {
    if (phase !== 'beats' || !currentBeat) return
    if (visibleBeatChars < currentBeat.text.en.length) {
      const t = window.setTimeout(() => {
        setVisibleBeatChars((c) => Math.min(currentBeat.text.en.length, c + 2))
        audio.playVoiceBlip(360, 'triangle')
      }, 22)
      return () => window.clearTimeout(t)
    }
  }, [phase, beatIdx, visibleBeatChars, currentBeat])

  // Phase 3: Dramatic Title Card Slam -> Auto-enter Act I
  useEffect(() => {
    if (phase !== 'title_slam') return
    audio.playShoutImpact()
    const timer = window.setTimeout(() => {
      onComplete()
    }, 1800)
    return () => window.clearTimeout(timer)
  }, [phase, onComplete])

  const advance = () => {
    audio.unlock()
    if (phase === 'stamp') {
      if (stampChars < fullStamp.length) {
        setStampChars(fullStamp.length)
      } else {
        setPhase('beats')
      }
      return
    }
    if (phase === 'beats' && currentBeat) {
      if (visibleBeatChars < currentBeat.text.en.length) {
        setVisibleBeatChars(currentBeat.text.en.length)
        return
      }
      audio.playUiClick()
      if (beatIdx + 1 < intro.beats.length) {
        setBeatIdx((i) => i + 1)
        setVisibleBeatChars(0)
      } else {
        setPhase('title_slam')
      }
      return
    }
    if (phase === 'title_slam') {
      onComplete()
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        advance()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const isRevealed = phase === 'title_slam' || (phase === 'beats' && currentBeat?.mood !== 'dark')

  return (
    <main className="intro-screen" onClick={advance} aria-label="Episode Introduction">
      <div
        className={`intro-bg ${isRevealed ? 'is-revealed' : ''} ${
          phase === 'beats' && currentBeat?.mood === 'dramatic' ? 'is-zoomed' : ''
        }`}
        style={{ backgroundImage: `url(${bgUrl})` }}
        aria-hidden="true"
      />
      <div className="intro-letterbox top" aria-hidden="true" />
      <div className="intro-letterbox bottom" aria-hidden="true" />
      <div className="title-scanlines" aria-hidden="true" />

      {/* Top controls — stop propagation so clicking toggles doesn't skip dialogue */}
      <div className="intro-topbar" onClick={(e) => e.stopPropagation()}>
        <ArabicToggles
          subjectLanguage={episode.subjectLanguage}
          arabicMode={arabicMode}
          onChange={onChangeArabicMode}
          compact
        />
        <button
          id="btn-skip-intro"
          type="button"
          className="pixel-icon-btn"
          onClick={() => {
            audio.playUiClick()
            onComplete()
          }}
        >
          SKIP INTRO ⏭
        </button>
      </div>

      {phase === 'stamp' && (
        <section className="intro-stamp-stage">
          <pre className="retro-timestamp-text">
            {fullStamp.slice(0, stampChars)}
            <span className="retro-cursor">█</span>
          </pre>
        </section>
      )}

      {phase === 'beats' && currentBeat && (
        <section className="intro-beat-stage">
          <div className="intro-beat-progress">
            {intro.beats.map((_, i) => (
              <span key={i} className={`beat-pip ${i <= beatIdx ? 'is-lit' : ''}`} />
            ))}
          </div>

          <div className="intro-dialogue-box">
            {currentBeat.speakerLabel && (
              <div className="intro-speaker-tag">
                <BilingualBlock
                  text={currentBeat.speakerLabel}
                  arabicMode={arabicMode}
                  compact
                  showBadge={false}
                />
              </div>
            )}
            <BilingualBlock
              text={currentBeat.text}
              arabicMode={arabicMode}
              visibleEnChars={visibleBeatChars}
            />
            <div className="intro-continue-hint">
              {visibleBeatChars >= currentBeat.text.en.length ? 'TAP OR PRESS SPACE ▾' : '···'}
            </div>
          </div>
        </section>
      )}

      {phase === 'title_slam' && (
        <section className="intro-title-slam">
          <div className="slam-flash" aria-hidden="true" />
          <div className="slam-card">
            <span className="slam-case-num">{episode.episodeNumber}</span>
            <h1 className="slam-title">{episode.title.en}</h1>
            <p className="slam-subtitle">{episode.subtitle.en}</p>
          </div>
        </section>
      )}
    </main>
  )
}
