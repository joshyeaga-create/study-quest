import React from 'react'
import { audio } from '../engine/audio'
import type { ArabicMode, SubjectLanguage } from '../engine/types'

interface ArabicTogglesProps {
  subjectLanguage: SubjectLanguage
  arabicMode: ArabicMode
  onChange: (next: ArabicMode) => void
  compact?: boolean
}

/**
 * Two dedicated toggle buttons shown automatically on every English-subject game:
 *  1) Classical Arabic (فصحى)
 *  2) Modern Egyptian Arabic (مصري)
 * Clicking the active button turns translations back off (English only).
 */
export const ArabicToggles: React.FC<ArabicTogglesProps> = ({
  subjectLanguage,
  arabicMode,
  onChange,
  compact = false,
}) => {
  if (subjectLanguage !== 'en') return null

  const toggleMode = (target: 'fusha' | 'egyptian') => {
    audio.playUiClick()
    onChange(arabicMode === target ? 'off' : target)
  }

  return (
    <div
      className={`arabic-toggle-group ${compact ? 'arabic-toggle-compact' : ''}`}
      role="group"
      aria-label="Arabic Translation Toggles"
    >
      <button
        id="btn-toggle-fusha"
        type="button"
        className={`pixel-toggle-btn ${arabicMode === 'fusha' ? 'is-active is-fusha' : ''}`}
        aria-pressed={arabicMode === 'fusha'}
        onClick={() => toggleMode('fusha')}
        title="Toggle Classical Arabic (فصحى) bilingual translation"
      >
        <span className="toggle-indicator" aria-hidden="true" />
        <span className="toggle-ar" dir="rtl" lang="ar">فصحى</span>
        {!compact && <span className="toggle-en">Classical AR</span>}
      </button>

      <button
        id="btn-toggle-egyptian"
        type="button"
        className={`pixel-toggle-btn ${arabicMode === 'egyptian' ? 'is-active is-egyptian' : ''}`}
        aria-pressed={arabicMode === 'egyptian'}
        onClick={() => toggleMode('egyptian')}
        title="Toggle Modern Egyptian Arabic (عامية مصرية) bilingual translation"
      >
        <span className="toggle-indicator" aria-hidden="true" />
        <span className="toggle-ar" dir="rtl" lang="ar">مصري</span>
        {!compact && <span className="toggle-en">Egyptian AR</span>}
      </button>
    </div>
  )
}
