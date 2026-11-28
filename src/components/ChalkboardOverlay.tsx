import React from 'react'
import type { ArabicMode, ChalkboardVisual } from '../engine/types'
import { StudyDiagram } from './Diagrams'
import { BilingualBlock } from './RichText'

interface ChalkboardOverlayProps {
  visual: ChalkboardVisual
  arabicMode: ArabicMode
}

export const ChalkboardOverlay: React.FC<ChalkboardOverlayProps> = ({
  visual,
  arabicMode,
}) => {
  return (
    <aside className="chalkboard-frame" aria-label={visual.title.en}>
      <div className="chalkboard-slate">
        <header className="chalkboard-header">
          <span className="chalkboard-kicker">
            <span className="chalk-dot" aria-hidden="true" />
            <BilingualBlock text={visual.kicker} arabicMode={arabicMode} compact showBadge={false} />
          </span>
          <h2 className="chalkboard-title">
            <BilingualBlock text={visual.title} arabicMode={arabicMode} compact showBadge={false} />
          </h2>
        </header>

        {visual.layout === 'diagram' && visual.diagramId && (
          <div className="chalkboard-diagram-body">
            <div className="chalkboard-diagram-box">
              <StudyDiagram diagramId={visual.diagramId} />
            </div>
            {visual.caption && (
              <div className="chalkboard-caption">
                <BilingualBlock text={visual.caption} arabicMode={arabicMode} compact />
              </div>
            )}
          </div>
        )}

        {visual.layout === 'compare' && visual.compare && (
          <div className="chalkboard-compare-grid">
            {visual.compare.map((side, idx) => (
              <div
                key={idx}
                className={`chalk-compare-card is-${side.verdict}`}
              >
                <span className="chalk-compare-badge">
                  <BilingualBlock text={side.badge} arabicMode={arabicMode} compact showBadge={false} />
                </span>
                <div className="chalk-compare-heading">
                  <BilingualBlock text={side.heading} arabicMode={arabicMode} compact showBadge={false} />
                </div>
                <div className="chalk-compare-example">
                  <BilingualBlock text={side.example} arabicMode={arabicMode} compact />
                </div>
              </div>
            ))}
          </div>
        )}

        {visual.layout === 'tiles' && visual.tiles && (
          <div className={`chalkboard-tiles-grid cols-${Math.min(visual.tiles.length, 4)}`}>
            {visual.tiles.map((tile, idx) => (
              <div
                key={idx}
                className={`chalk-tile accent-${tile.accent ?? 'gold'}`}
                style={{ animationDelay: `${idx * 70}ms` }}
              >
                <span className="chalk-tile-icon" aria-hidden="true">{tile.icon}</span>
                <div className="chalk-tile-content">
                  <div className="chalk-tile-title">
                    <BilingualBlock text={tile.title} arabicMode={arabicMode} compact showBadge={false} />
                  </div>
                  <div className="chalk-tile-detail">
                    <BilingualBlock text={tile.detail} arabicMode={arabicMode} compact showBadge={false} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  )
}
