import type { EpisodeData } from '../engine/types'
import manifest from './manifest.json'
import { SOURCES_OF_LINGUISTIC_RESEARCH_EPISODE } from './sources-of-linguistic-research'

// Registry of all standalone subject games.
// Adding a new subject episode here (and in manifest.json) automatically publishes
// it at its own clean standalone URL: /study-quest/<slug>/
export const EPISODE_REGISTRY: Record<string, EpisodeData> = {
  [SOURCES_OF_LINGUISTIC_RESEARCH_EPISODE.slug]: SOURCES_OF_LINGUISTIC_RESEARCH_EPISODE,
}

export const DEFAULT_EPISODE: EpisodeData =
  EPISODE_REGISTRY[manifest.defaultSlug] ?? SOURCES_OF_LINGUISTIC_RESEARCH_EPISODE

export function resolveActiveEpisode(): EpisodeData {
  if (typeof window !== 'undefined') {
    // 1. Explicit query parameter (?case=<slug>)
    const params = new URLSearchParams(window.location.search)
    const querySlug = params.get('case')
    if (querySlug && EPISODE_REGISTRY[querySlug]) {
      return EPISODE_REGISTRY[querySlug]
    }

    // 2. Embedded standalone episode meta tag (injected into dist/<slug>/index.html)
    const metaEl = document.querySelector<HTMLMetaElement>(
      'meta[name="study-quest-episode"]',
    )
    const metaSlug = metaEl?.content?.trim()
    if (metaSlug && EPISODE_REGISTRY[metaSlug]) {
      return EPISODE_REGISTRY[metaSlug]
    }

    // 3. Clean path segment (/study-quest/<slug>/ or /<slug>/)
    const segments = window.location.pathname.split('/').filter(Boolean)
    for (let i = segments.length - 1; i >= 0; i -= 1) {
      const candidate = decodeURIComponent(segments[i])
      if (EPISODE_REGISTRY[candidate]) {
        return EPISODE_REGISTRY[candidate]
      }
    }
  }

  return DEFAULT_EPISODE
}
