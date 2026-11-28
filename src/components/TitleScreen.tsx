import React from 'react'
import { audio } from '../engine/audio'
import type {
  ArabicMode,
  DifficultyMode,
  EpisodeData,
  SaveState,
  ThemeTokens,
} from '../engine/types'
import { ArabicToggles } from './ArabicToggles'
import { BilingualBlock } from './RichText'

interface TitleScreenProps {
  episode: EpisodeData
  theme: ThemeTokens
  difficulty: DifficultyMode
  arabicMode: ArabicMode
  audioOn: boolean
  savedProgress: SaveState | null
  hasPrologue: boolean
  onSelectDifficulty: (mode: DifficultyMode) => void
  onChangeArabicMode: (mode: ArabicMode) => void
  onToggleAudio: () => void
  onStartNew: () => void
  onSkipToTrial: () => void
  onContinue: () => void
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  episode,
  theme,
  difficulty,
  arabicMode,
  audioOn,
  savedProgress,
  hasPrologue,
  onSelectDifficulty,
  onChangeArabicMode,
  onToggleAudio,
  onStartNew,
  onSkipToTrial,
  onContinue,
}) => {
  const bgUrl = episode.backgrounds[episode.titleBackgroundId]
  const canContinue = Boolean(savedProgress && !savedProgress.completed)
  const trialCount = episode.acts.filter((a) => a.phase !== 'prologue').length

  return (
    <main className="title-screen" aria-label="Game Title Menu">
      <div
        className="title-backdrop"
        style={{ backgroundImage: `url(${bgUrl})` }}
        aria-hidden="true"
      />
      <div className="title-vignette" aria-hidden="true" />
      <div className="title-scanlines" aria-hidden="true" />

      {/* Subtle floating archival dust motes */}
      <div className="dust-layer" aria-hidden="true">
        <span className="dust-mote d1" />
        <span className="dust-mote d2" />
        <span className="dust-mote d3" />
        <span className="dust-mote d4" />
        <span className="dust-mote d5" />
        <span className="dust-mote d6" />
      </div>

      {/* Top utility bar */}
      <header className="title-topbar">
        <div className="cartridge-stamp">
          <span className="cartridge-led" aria-hidden="true" />
          <span>{episode.courseBadge}</span>
        </div>

        <div className="title-topbar-controls">
          <ArabicToggles
            subjectLanguage={episode.subjectLanguage}
            arabicMode={arabicMode}
            onChange={onChangeArabicMode}
            compact
          />
          <button
            id="btn-title-audio"
            type="button"
            className={`pixel-icon-btn ${audioOn ? 'is-on' : ''}`}
            onClick={() => {
              audio.unlock()
              onToggleAudio()
            }}
            aria-label={audioOn ? 'Mute retro audio' : 'Unmute retro audio'}
          >
            {audioOn ? '♪ SFX ON' : '♪ MUTED'}
          </button>
        </div>
      </header>

      {/* Center Hero Cartridge Plaque */}
      <section className="title-hero-card">
        <div className="title-corner tl" aria-hidden="true" />
        <div className="title-corner tr" aria-hidden="true" />
        <div className="title-corner bl" aria-hidden="true" />
        <div className="title-corner br" aria-hidden="true" />

        <div className="title-world-kicker">
          <span className="case-chip">{episode.episodeNumber}</span>
          <span className="world-name">{theme.label}</span>
          <span className="time-chip">
            ~{episode.estimatedMinutes} MIN ·{' '}
            {hasPrologue ? `PROLOGUE + ${trialCount} TRIAL ACTS` : `${episode.acts.length} ACTS`}
          </span>
        </div>

        <h1 className="title-main-heading">
          <BilingualBlock text={episode.title} arabicMode={arabicMode} showBadge={false} />
        </h1>

        <div className="title-subject-ribbon">
          <BilingualBlock text={episode.subtitle} arabicMode={arabicMode} compact showBadge={false} />
        </div>

        <div className="title-tagline">
          <BilingualBlock text={episode.tagline} arabicMode={arabicMode} compact />
        </div>

        {/* Difficulty Selector */}
        <div className="mode-selector" role="radiogroup" aria-label="Game Mode">
          <button
            id="btn-mode-study"
            type="button"
            role="radio"
            aria-checked={difficulty === 'study'}
            className={`mode-card ${difficulty === 'study' ? 'is-selected' : ''}`}
            onClick={() => {
              audio.unlock()
              audio.playUiClick()
              onSelectDifficulty('study')
            }}
          >
            <span className="mode-badge">∞ RETRIES</span>
            <span className="mode-title">STUDY MODE</span>
            <span className="mode-desc">Unlimited retries through both Prologue &amp; Trial</span>
          </button>

          <button
            id="btn-mode-exam"
            type="button"
            role="radio"
            aria-checked={difficulty === 'exam'}
            className={`mode-card ${difficulty === 'exam' ? 'is-selected' : ''}`}
            onClick={() => {
              audio.unlock()
              audio.playUiClick()
              onSelectDifficulty('exam')
            }}
          >
            <span className="mode-badge">5 SEALS · HIGH TENSION</span>
            <span className="mode-title">EXAM MODE</span>
            <span className="mode-desc">Safe Prologue training, then strict shattering seals in the Trial</span>
          </button>
        </div>

        {/* Full Arabic Toggle Row on Menu */}
        {episode.subjectLanguage === 'en' && (
          <div className="title-arabic-row">
            <span className="title-arabic-label">BILINGUAL SUBTITLES:</span>
            <ArabicToggles
              subjectLanguage={episode.subjectLanguage}
              arabicMode={arabicMode}
              onChange={onChangeArabicMode}
            />
          </div>
        )}

        {/* Primary CTA Buttons */}
        <div className="title-cta-row">
          <button
            id="btn-start-game"
            type="button"
            className="pixel-cta-primary"
            onClick={() => {
              audio.unlock()
              audio.playShoutImpact()
              onStartNew()
            }}
          >
            <span className="cta-arrow" aria-hidden="true">▶</span>
            <span>{canContinue ? 'NEW SESSION' : 'START'}</span>
          </button>

          {canContinue && savedProgress && (
            <button
              id="btn-continue-game"
              type="button"
              className="pixel-cta-secondary"
              onClick={() => {
                audio.unlock()
                audio.playFolioChime()
                onContinue()
              }}
            >
              <span>CONTINUE</span>
              <span className="continue-meta">
                {episode.acts[savedProgress.actIndex]?.actNumber ?? 'PROLOGUE'}
              </span>
            </button>
          )}

          {hasPrologue && (
            <button
              id="btn-skip-to-trial"
              type="button"
              className="pixel-cta-skip"
              onClick={() => {
                audio.unlock()
                audio.playDeskSlam()
                onSkipToTrial()
              }}
              title="Already studied? Jump straight to Dr. Basil's Trial with all Study Cards unlocked"
            >
              <span>⚡ SKIP TO TRIAL</span>
            </button>
          )}
        </div>
      </section>

      <footer className="title-footer">
        <span>RETRO EDITION · KEYBOARD (SPACE / ENTER) OR TAP TO PLAY</span>
      </footer>
    </main>
  )
}
