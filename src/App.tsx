import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { DebriefScreen } from './components/DebriefScreen'
import { GameStage } from './components/GameStage'
import { IntroSequence } from './components/IntroSequence'
import { TitleScreen } from './components/TitleScreen'
import { audio } from './engine/audio'
import { clearSaveState, loadSaveState, persistSaveState } from './engine/storage'
import { resolveTheme, themeToCssVars } from './engine/themes'
import type {
  ArabicMode,
  DifficultyMode,
  MistakeRecord,
  SaveState,
} from './engine/types'
import { resolveActiveEpisode } from './episodes/registry'

type ScreenState = 'title' | 'intro' | 'playing' | 'debrief'

const MAX_CREDIBILITY = 5

export function App() {
  const episode = useMemo(() => resolveActiveEpisode(), [])
  const theme = useMemo(
    () => resolveTheme(episode.themeId, episode.themeOverrides),
    [episode],
  )
  const cssVars = useMemo(() => themeToCssVars(theme), [theme])

  const [savedProgress, setSavedProgress] = useState<SaveState | null>(() =>
    loadSaveState(episode.id),
  )

  const [screen, setScreen] = useState<ScreenState>('title')
  const [difficulty, setDifficulty] = useState<DifficultyMode>(
    savedProgress?.difficulty ?? 'study',
  )
  const [arabicMode, setArabicMode] = useState<ArabicMode>(
    savedProgress?.arabicMode ?? 'off',
  )
  const [audioOn, setAudioOn] = useState(true)

  // Gameplay progress state
  const [actIndex, setActIndex] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [credibility, setCredibility] = useState(MAX_CREDIBILITY)
  const [unlockedEvidenceIds, setUnlockedEvidenceIds] = useState<string[]>([])
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([])
  const [correctFirstTryCount, setCorrectFirstTryCount] = useState(0)
  const [totalChallengesCount, setTotalChallengesCount] = useState(0)

  // Keep page <title> synced to the active subject episode
  useEffect(() => {
    document.title = `${episode.title.en} — ${episode.subtitle.en}`
  }, [episode])

  // Auto-save checkpoint whenever gameplay state updates
  useEffect(() => {
    if (screen !== 'playing' && screen !== 'debrief') return
    const nextSave: SaveState = {
      episodeId: episode.id,
      difficulty,
      arabicMode,
      actIndex,
      stepIndex,
      credibility,
      maxCredibility: MAX_CREDIBILITY,
      unlockedEvidenceIds,
      mistakes,
      correctFirstTryCount,
      totalChallengesCount,
      completed: screen === 'debrief',
      savedAt: Date.now(),
    }
    persistSaveState(nextSave)
  }, [
    screen,
    episode.id,
    difficulty,
    arabicMode,
    actIndex,
    stepIndex,
    credibility,
    unlockedEvidenceIds,
    mistakes,
    correctFirstTryCount,
    totalChallengesCount,
  ])

  const handleToggleAudio = useCallback(() => {
    const enabled = audio.toggleAllAudio()
    setAudioOn(enabled)
  }, [])

  const startFreshSession = useCallback(
    (selectedDifficulty: DifficultyMode) => {
      clearSaveState(episode.id)
      setSavedProgress(null)
      setDifficulty(selectedDifficulty)
      setActIndex(0)
      setStepIndex(0)
      setCredibility(MAX_CREDIBILITY)
      setUnlockedEvidenceIds([])
      setMistakes([])
      setCorrectFirstTryCount(0)
      setTotalChallengesCount(0)
      audio.setBgmTrack('title')
      setScreen('intro')
    },
    [episode.id],
  )

  const handleContinueSaved = useCallback(() => {
    if (!savedProgress) return
    setDifficulty(savedProgress.difficulty)
    setArabicMode(savedProgress.arabicMode)
    setActIndex(savedProgress.actIndex)
    setStepIndex(savedProgress.stepIndex)
    setCredibility(Math.max(1, savedProgress.credibility))
    setUnlockedEvidenceIds(savedProgress.unlockedEvidenceIds)
    setMistakes(savedProgress.mistakes)
    setCorrectFirstTryCount(savedProgress.correctFirstTryCount)
    setTotalChallengesCount(savedProgress.totalChallengesCount)
    setScreen('playing')
  }, [savedProgress])

  const handleUnlockEvidence = useCallback((ids: string[]) => {
    setUnlockedEvidenceIds((prev) => Array.from(new Set([...prev, ...ids])))
  }, [])

  const handleRecordMistake = useCallback(
    (mistake: MistakeRecord) => {
      setMistakes((prev) => [...prev, mistake])
      if (difficulty === 'exam') {
        setCredibility((c) => Math.max(0, c - 1))
      }
    },
    [difficulty],
  )

  const handleRecordChallengeResult = useCallback((firstTryCorrect: boolean) => {
    setTotalChallengesCount((t) => t + 1)
    if (firstTryCorrect) {
      setCorrectFirstTryCount((c) => c + 1)
    }
  }, [])

  const handleStepComplete = useCallback(() => {
    const currentAct = episode.acts[actIndex]
    if (stepIndex + 1 < currentAct.steps.length) {
      setStepIndex((s) => s + 1)
    } else if (actIndex + 1 < episode.acts.length) {
      setActIndex((a) => a + 1)
      setStepIndex(0)
    } else {
      // Ensure every card is available on the Master Study Cheat Sheet
      setUnlockedEvidenceIds(episode.evidence.map((e) => e.id))
      setScreen('debrief')
    }
  }, [episode, actIndex, stepIndex])

  return (
    <div className="app-root" style={cssVars as React.CSSProperties}>
      {screen === 'title' && (
        <TitleScreen
          episode={episode}
          theme={theme}
          difficulty={difficulty}
          arabicMode={arabicMode}
          audioOn={audioOn}
          savedProgress={savedProgress}
          onSelectDifficulty={setDifficulty}
          onChangeArabicMode={setArabicMode}
          onToggleAudio={handleToggleAudio}
          onStartNew={() => startFreshSession(difficulty)}
          onContinue={handleContinueSaved}
        />
      )}

      {screen === 'intro' && (
        <IntroSequence
          episode={episode}
          arabicMode={arabicMode}
          onChangeArabicMode={setArabicMode}
          onComplete={() => setScreen('playing')}
        />
      )}

      {screen === 'playing' && (
        <GameStage
          episode={episode}
          theme={theme}
          difficulty={difficulty}
          arabicMode={arabicMode}
          audioOn={audioOn}
          actIndex={actIndex}
          stepIndex={stepIndex}
          credibility={credibility}
          maxCredibility={MAX_CREDIBILITY}
          unlockedEvidenceIds={unlockedEvidenceIds}
          onChangeArabicMode={setArabicMode}
          onToggleAudio={handleToggleAudio}
          onUnlockEvidence={handleUnlockEvidence}
          onRecordMistake={handleRecordMistake}
          onRecordChallengeResult={handleRecordChallengeResult}
          onStepComplete={handleStepComplete}
          onSwitchToStudyMode={() => {
            setDifficulty('study')
            setCredibility(MAX_CREDIBILITY)
          }}
          onRestoreCredibility={() => setCredibility(MAX_CREDIBILITY)}
          onReturnTitle={() => {
            audio.setBgmTrack('none')
            setSavedProgress(loadSaveState(episode.id))
            setScreen('title')
          }}
        />
      )}

      {screen === 'debrief' && (
        <DebriefScreen
          episode={episode}
          theme={theme}
          difficulty={difficulty}
          arabicMode={arabicMode}
          credibility={credibility}
          maxCredibility={MAX_CREDIBILITY}
          correctFirstTryCount={correctFirstTryCount}
          totalChallengesCount={totalChallengesCount}
          mistakes={mistakes}
          onChangeArabicMode={setArabicMode}
          onReplay={(mode) => startFreshSession(mode)}
          onReturnTitle={() => {
            audio.setBgmTrack('none')
            setSavedProgress(loadSaveState(episode.id))
            setScreen('title')
          }}
        />
      )}
    </div>
  )
}

export default App
