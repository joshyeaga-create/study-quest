import React, { useMemo, useState } from 'react'
import { audio } from '../engine/audio'
import type { ArabicMode, EvidenceCard, ThemeTokens } from '../engine/types'
import { PixelIcon, StudyDiagram } from './Diagrams'
import { BilingualBlock, FormulaBlock } from './RichText'

interface FolioDrawerProps {
  open: boolean
  presentMode: boolean
  cards: EvidenceCard[]
  unlockedIds: string[]
  arabicMode: ArabicMode
  theme: ThemeTokens
  onClose: () => void
  onPresentCard?: (cardId: string) => void
}

export const FolioDrawer: React.FC<FolioDrawerProps> = ({
  open,
  presentMode,
  cards,
  unlockedIds,
  arabicMode,
  theme,
  onClose,
  onPresentCard,
}) => {
  const unlockedCards = useMemo(
    () => cards.filter((c) => unlockedIds.includes(c.id)),
    [cards, unlockedIds],
  )
  const [selectedId, setSelectedId] = useState<string | null>(null)

  if (!open) return null

  const activeCard =
    unlockedCards.find((c) => c.id === selectedId) ?? unlockedCards[0] ?? null

  return (
    <div
      className="folio-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={theme.folioTerm.en}
      onClick={onClose}
    >
      <div className="folio-modal" onClick={(e) => e.stopPropagation()}>
        <header className="folio-header">
          <div className="folio-title-wrap">
            <span className="folio-badge">{presentMode ? 'SELECT EVIDENCE TO PRESENT' : 'STUDY RECORD'}</span>
            <h2 className="folio-heading">
              <BilingualBlock text={theme.folioTerm} arabicMode={arabicMode} compact showBadge={false} />
            </h2>
          </div>
          <button
            id="btn-close-folio"
            type="button"
            className="pixel-icon-btn"
            onClick={() => {
              audio.playUiClick()
              onClose()
            }}
          >
            ✕ CLOSE
          </button>
        </header>

        {unlockedCards.length === 0 ? (
          <div className="folio-empty">
            <p>No study cards logged yet. Continue the briefing to unlock your first reference card!</p>
          </div>
        ) : (
          <div className="folio-body">
            {/* Left/Top Card Selector Strip */}
            <aside className="folio-list" aria-label="Evidence Cards">
              {unlockedCards.map((card) => {
                const isSelected = activeCard?.id === card.id
                return (
                  <button
                    key={card.id}
                    type="button"
                    className={`folio-list-item ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => {
                      audio.playUiClick()
                      setSelectedId(card.id)
                    }}
                  >
                    <PixelIcon icon={card.icon} size={26} />
                    <div className="folio-list-meta">
                      <span className="folio-list-cat">{card.category.en}</span>
                      <span className="folio-list-name">{card.title.en}</span>
                    </div>
                  </button>
                )
              })}
            </aside>

            {/* Right Detail Panel */}
            {activeCard && (
              <section className="folio-detail">
                <div className="folio-detail-top">
                  <div className="folio-detail-icon-box">
                    <PixelIcon icon={activeCard.icon} size={40} />
                  </div>
                  <div className="folio-detail-headings">
                    <span className="folio-cat-pill">
                      <BilingualBlock
                        text={activeCard.category}
                        arabicMode={arabicMode}
                        compact
                        showBadge={false}
                      />
                    </span>
                    <h3 className="folio-card-title">
                      <BilingualBlock text={activeCard.title} arabicMode={arabicMode} compact />
                    </h3>
                    <div className="folio-card-sub">
                      <BilingualBlock
                        text={activeCard.subtitle}
                        arabicMode={arabicMode}
                        compact
                        showBadge={false}
                      />
                    </div>
                  </div>
                </div>

                <div className="folio-summary-box">
                  <BilingualBlock text={activeCard.summary} arabicMode={arabicMode} />
                </div>

                {activeCard.diagramId && <StudyDiagram diagramId={activeCard.diagramId} />}

                {activeCard.formula && <FormulaBlock formula={activeCard.formula} />}

                {activeCard.codeBlock && (
                  <pre className="code-block">
                    <code>{activeCard.codeBlock}</code>
                  </pre>
                )}

                <ul className="folio-keypoints">
                  {activeCard.keyPoints.map((kp, i) => (
                    <li key={i} className="folio-keypoint-item">
                      <BilingualBlock text={kp} arabicMode={arabicMode} compact />
                    </li>
                  ))}
                </ul>

                {presentMode && onPresentCard && (
                  <div className="folio-present-bar">
                    <button
                      id="btn-present-selected-evidence"
                      type="button"
                      className="pixel-cta-danger"
                      onClick={() => onPresentCard(activeCard.id)}
                    >
                      <span>⚡ {theme.presentTerm.en}</span>
                      <span className="present-sub">— {activeCard.title.en}</span>
                    </button>
                  </div>
                )}
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
