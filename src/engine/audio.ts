/**
 * Pure Web Audio API GBA/DS Retro Chiptune Sound & BGM Engine.
 * Zero external audio files — works offline and inside single-file exports.
 */

export type BgmTrack = 'none' | 'title' | 'prologue' | 'briefing' | 'audit' | 'showdown'

class RetroAudioEngine {
  private ctx: AudioContext | null = null
  private sfxEnabled = true
  private bgmEnabled = true
  private currentTrack: BgmTrack = 'none'
  private bgmTimer: number | null = null
  private stepIndex = 0
  private lastBlipAt = 0

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  public unlock() {
    this.ensureContext()
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled
  }

  public setBgmEnabled(enabled: boolean) {
    this.bgmEnabled = enabled
    if (!enabled) {
      this.stopBgmLoop()
    } else if (this.currentTrack !== 'none') {
      this.startBgmLoop()
    }
  }

  public isSfxEnabled() {
    return this.sfxEnabled
  }

  public isBgmEnabled() {
    return this.bgmEnabled
  }

  public toggleAllAudio(): boolean {
    const next = !(this.sfxEnabled || this.bgmEnabled)
    this.sfxEnabled = next
    this.bgmEnabled = next
    if (!next) {
      this.stopBgmLoop()
    } else if (this.currentTrack !== 'none') {
      this.startBgmLoop()
    }
    return next
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'square',
    volume = 0.06,
    delay = 0,
    slideToFreq?: number,
  ) {
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now)
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideToFreq), now + duration)
    }
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(volume, now + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + duration + 0.02)
  }

  public playVoiceBlip(pitch = 420, wave: 'square' | 'triangle' = 'square') {
    if (!this.sfxEnabled) return
    const nowMs = performance.now()
    if (nowMs - this.lastBlipAt < 46) return
    this.lastBlipAt = nowMs
    const jitter = (Math.random() - 0.5) * 28
    this.playTone(pitch + jitter, 0.042, wave, 0.032)
  }

  public playUiClick() {
    if (!this.sfxEnabled) return
    this.playTone(660, 0.045, 'square', 0.04)
    this.playTone(880, 0.055, 'triangle', 0.035, 0.035)
  }

  public playSnapClick() {
    if (!this.sfxEnabled) return
    this.playTone(520, 0.05, 'triangle', 0.065, 0, 780)
    this.playTone(1040, 0.06, 'square', 0.035, 0.03)
  }

  public playComboChime(streak = 1) {
    if (!this.sfxEnabled) return
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66]
    const base = scale[Math.min(streak - 1, scale.length - 1)]
    this.playTone(base, 0.09, 'triangle', 0.065, 0)
    this.playTone(base * 1.25, 0.14, 'square', 0.045, 0.06)
  }

  public playMarkerSwipe() {
    if (!this.sfxEnabled) return
    this.playTone(260, 0.07, 'sawtooth', 0.04, 0, 150)
    this.playTone(190, 0.08, 'triangle', 0.05, 0.04, 120)
  }

  public playStampThud() {
    if (!this.sfxEnabled) return
    // Heavy Papers, Please rubber stamp impact
    this.playTone(155, 0.14, 'triangle', 0.14, 0, 44)
    this.playTone(92, 0.18, 'sawtooth', 0.08, 0.01, 38)
    this.playTone(320, 0.06, 'square', 0.04, 0.02, 180)
  }

  public playSealShatter() {
    if (!this.sfxEnabled) return
    // Dramatic wax/crystal crack + low warning thud when losing an Exam Mode seal
    this.playTone(130, 0.25, 'sawtooth', 0.11, 0, 52)
    this.playTone(880, 0.06, 'square', 0.05, 0.03, 420)
    this.playTone(620, 0.07, 'square', 0.045, 0.08, 280)
    this.playTone(420, 0.12, 'sawtooth', 0.05, 0.13, 140)
  }

  public playHeartbeat() {
    if (!this.sfxEnabled) return
    this.playTone(72, 0.11, 'sine', 0.085, 0, 48)
    this.playTone(66, 0.13, 'sine', 0.065, 0.16, 44)
  }

  public playFolioChime() {
    if (!this.sfxEnabled) return
    this.playTone(523.25, 0.09, 'triangle', 0.065, 0)
    this.playTone(659.25, 0.09, 'triangle', 0.065, 0.075)
    this.playTone(783.99, 0.11, 'triangle', 0.07, 0.15)
    this.playTone(1046.5, 0.22, 'square', 0.045, 0.23)
  }

  public playShoutImpact() {
    if (!this.sfxEnabled) return
    // Punchy GBA brass-like dramatic chord stab
    this.playTone(220, 0.32, 'sawtooth', 0.08, 0, 196)
    this.playTone(329.63, 0.3, 'square', 0.07, 0)
    this.playTone(440, 0.34, 'square', 0.07, 0.02)
    this.playTone(659.25, 0.36, 'sawtooth', 0.06, 0.04)
    this.playTone(110, 0.22, 'triangle', 0.11, 0, 55)
  }

  public playPressSting() {
    if (!this.sfxEnabled) return
    this.playTone(587.33, 0.08, 'square', 0.055, 0)
    this.playTone(880, 0.14, 'square', 0.055, 0.065)
  }

  public playWrongBuzz() {
    if (!this.sfxEnabled) return
    this.playTone(185, 0.14, 'sawtooth', 0.075, 0, 140)
    this.playTone(145, 0.22, 'sawtooth', 0.08, 0.12, 110)
  }

  public playDeskSlam() {
    if (!this.sfxEnabled) return
    this.playTone(140, 0.12, 'triangle', 0.12, 0, 48)
    this.playTone(95, 0.15, 'sawtooth', 0.06, 0.01, 42)
  }

  public playVictoryFanfare() {
    if (!this.sfxEnabled) return
    const notes = [
      { f: 523.25, t: 0, d: 0.11 },
      { f: 659.25, t: 0.11, d: 0.11 },
      { f: 783.99, t: 0.22, d: 0.11 },
      { f: 1046.5, t: 0.34, d: 0.36 },
      { f: 783.99, t: 0.56, d: 0.11 },
      { f: 1046.5, t: 0.68, d: 0.45 },
    ]
    for (const n of notes) {
      this.playTone(n.f, n.d, 'square', 0.055, n.t)
      this.playTone(n.f / 2, n.d, 'triangle', 0.06, n.t)
    }
  }

  public playStampTick() {
    if (!this.sfxEnabled) return
    this.playTone(980, 0.025, 'square', 0.03)
  }

  public setBgmTrack(track: BgmTrack) {
    if (this.currentTrack === track) return
    this.currentTrack = track
    this.stepIndex = 0
    this.stopBgmLoop()
    if (track !== 'none' && this.bgmEnabled) {
      this.startBgmLoop()
    }
  }

  private stopBgmLoop() {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer)
      this.bgmTimer = null
    }
  }

  private startBgmLoop() {
    this.stopBgmLoop()
    if (typeof window === 'undefined') return

    // Tasteful, low-volume GBA/DS looping motifs — cozy study vs high-tension trial!
    const patterns: Record<
      Exclude<BgmTrack, 'none'>,
      { tempoMs: number; melody: number[]; bass: number[]; pulse?: boolean }
    > = {
      title: {
        tempoMs: 360,
        melody: [293.66, 0, 349.23, 440, 392, 0, 349.23, 329.63, 293.66, 0, 440, 523.25, 440, 0, 392, 349.23],
        bass: [146.83, 0, 146.83, 0, 130.81, 0, 130.81, 0, 116.54, 0, 116.54, 0, 130.81, 0, 146.83, 0],
      },
      prologue: {
        tempoMs: 350,
        melody: [261.63, 329.63, 392, 0, 440, 392, 329.63, 0, 293.66, 349.23, 440, 0, 392, 329.63, 293.66, 0],
        bass: [130.81, 0, 196, 0, 174.61, 0, 130.81, 0, 146.83, 0, 220, 0, 196, 0, 146.83, 0],
      },
      briefing: {
        tempoMs: 300,
        melody: [329.63, 392, 440, 0, 392, 329.63, 293.66, 0, 349.23, 440, 493.88, 0, 440, 392, 329.63, 0],
        bass: [146.83, 0, 220, 0, 130.81, 0, 196, 0, 116.54, 0, 174.61, 0, 130.81, 0, 196, 0],
      },
      audit: {
        tempoMs: 195,
        pulse: true,
        melody: [293.66, 0, 349.23, 329.63, 293.66, 0, 440, 0, 415.3, 440, 349.23, 0, 329.63, 293.66, 261.63, 0],
        bass: [146.83, 146.83, 0, 146.83, 130.81, 130.81, 0, 130.81, 116.54, 116.54, 0, 116.54, 110, 0, 130.81, 0],
      },
      showdown: {
        tempoMs: 160,
        pulse: true,
        melody: [440, 0, 523.25, 493.88, 440, 587.33, 523.25, 0, 440, 0, 659.25, 587.33, 523.25, 493.88, 440, 0],
        bass: [146.83, 293.66, 146.83, 293.66, 116.54, 233.08, 116.54, 233.08, 130.81, 261.63, 130.81, 261.63, 110, 220, 130.81, 261.63],
      },
    }

    const pattern = patterns[this.currentTrack as Exclude<BgmTrack, 'none'>]
    if (!pattern) return

    this.bgmTimer = window.setInterval(() => {
      if (!this.bgmEnabled) return
      const idx = this.stepIndex % pattern.melody.length
      const m = pattern.melody[idx]
      const b = pattern.bass[idx]
      if (m > 0) {
        this.playTone(
          m,
          (pattern.tempoMs / 1000) * 0.78,
          pattern.pulse ? 'square' : 'triangle',
          pattern.pulse ? 0.017 : 0.022,
        )
      }
      if (b > 0) {
        this.playTone(b, (pattern.tempoMs / 1000) * 0.7, 'sine', pattern.pulse ? 0.032 : 0.026)
      }
      this.stepIndex++
    }, pattern.tempoMs)
  }
}

export const audio = new RetroAudioEngine()
