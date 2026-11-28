import katex from 'katex'
import React from 'react'
import type { ArabicMode, BilingualText } from '../engine/types'

/**
 * Renders lightweight inline markdown (**bold**, *italic*, `code`) and $LaTeX$ math.
 */
export const FormattedInline: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  // Split by $math$, **bold**, *italic*, `code`
  const tokenRegex = /(\$[^$]+\$|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g
  const parts = text.split(tokenRegex)

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part) return null
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          const expr = part.slice(1, -1)
          try {
            const html = katex.renderToString(expr, { throwOnError: false })
            return <span key={idx} className="inline-math" dangerouslySetInnerHTML={{ __html: html }} />
          } catch {
            return <code key={idx} className="inline-code">{expr}</code>
          }
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return <strong key={idx} className="inline-strong">{part.slice(2, -2)}</strong>
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return <em key={idx} className="inline-em">{part.slice(1, -1)}</em>
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return <code key={idx} className="inline-code">{part.slice(1, -1)}</code>
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>
      })}
    </span>
  )
}

export const FormulaBlock: React.FC<{ formula: string }> = ({ formula }) => {
  try {
    const html = katex.renderToString(formula, { displayMode: true, throwOnError: false })
    return <div className="formula-block" dangerouslySetInnerHTML={{ __html: html }} />
  } catch {
    return <pre className="code-block">{formula}</pre>
  }
}

export function getArabicLine(text: BilingualText, arabicMode: ArabicMode): string | null {
  if (arabicMode === 'fusha') return text.fusha ?? null
  if (arabicMode === 'egyptian') return text.egyptian ?? null
  return null
}

export interface BilingualBlockProps {
  text: BilingualText
  arabicMode: ArabicMode
  /** Optionally reveal only the first N characters of the English line for typewriter effect */
  visibleEnChars?: number
  compact?: boolean
  showBadge?: boolean
  className?: string
  enClassName?: string
}

export const BilingualBlock: React.FC<BilingualBlockProps> = ({
  text,
  arabicMode,
  visibleEnChars,
  compact = false,
  showBadge = true,
  className = '',
  enClassName = '',
}) => {
  const enDisplay =
    typeof visibleEnChars === 'number' ? text.en.slice(0, visibleEnChars) : text.en
  const arText = getArabicLine(text, arabicMode)
  const badgeLabel = arabicMode === 'fusha' ? 'فصحى' : 'مصري'

  return (
    <div className={`bilingual-block ${compact ? 'bilingual-compact' : ''} ${className}`}>
      <div className={`bilingual-en ${enClassName}`}>
        <FormattedInline text={enDisplay} />
      </div>
      {arText && (
        <div
          className={`bilingual-ar ${arabicMode === 'egyptian' ? 'ar-egyptian' : 'ar-fusha'}`}
          dir="rtl"
          lang="ar"
        >
          {showBadge && <span className="ar-dialect-tag">{badgeLabel}</span>}
          <span className="ar-text-content">
            <FormattedInline text={arText} />
          </span>
        </div>
      )}
    </div>
  )
}
