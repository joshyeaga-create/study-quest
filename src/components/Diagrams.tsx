import React from 'react'
import type { EvidenceCard } from '../engine/types'

export const PixelIcon: React.FC<{ icon: EvidenceCard['icon']; size?: number }> = ({
  icon,
  size = 28,
}) => {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 16 16',
    style: { imageRendering: 'pixelated' as const, flexShrink: 0 },
    'aria-hidden': true,
  }

  switch (icon) {
    case 'scroll':
      return (
        <svg {...props}>
          <rect x="3" y="2" width="10" height="12" fill="#f3dfb6" />
          <rect x="2" y="2" width="1" height="12" fill="#704a20" />
          <rect x="13" y="2" width="1" height="12" fill="#704a20" />
          <rect x="3" y="1" width="10" height="2" fill="#d49a2a" />
          <rect x="3" y="13" width="10" height="2" fill="#d49a2a" />
          <rect x="5" y="5" width="6" height="1" fill="#4f3318" />
          <rect x="5" y="7" width="6" height="1" fill="#4f3318" />
          <rect x="5" y="9" width="4" height="1" fill="#4f3318" />
          <rect x="10" y="10" width="2" height="2" fill="#c94038" />
        </svg>
      )
    case 'compass':
      return (
        <svg {...props}>
          <rect x="5" y="1" width="6" height="2" fill="#d49a2a" />
          <rect x="3" y="3" width="10" height="10" fill="#2c3e50" />
          <rect x="4" y="4" width="8" height="8" fill="#f4ead5" />
          <rect x="7" y="4" width="2" height="4" fill="#c94038" />
          <rect x="7" y="8" width="2" height="4" fill="#2d8a68" />
          <rect x="7" y="7" width="2" height="2" fill="#d49a2a" />
          <rect x="5" y="13" width="6" height="2" fill="#d49a2a" />
        </svg>
      )
    case 'flask':
      return (
        <svg {...props}>
          <rect x="6" y="1" width="4" height="2" fill="#c89b3c" />
          <rect x="6" y="3" width="4" height="4" fill="#d5e8ed" />
          <rect x="4" y="7" width="8" height="6" fill="#d5e8ed" />
          <rect x="5" y="9" width="6" height="3" fill="#2d8a68" />
          <rect x="3" y="13" width="10" height="2" fill="#526a75" />
          <rect x="6" y="10" width="1" height="1" fill="#9ff0d0" />
          <rect x="9" y="11" width="1" height="1" fill="#9ff0d0" />
        </svg>
      )
    case 'shield':
      return (
        <svg {...props}>
          <rect x="3" y="2" width="10" height="7" fill="#2d8a68" />
          <rect x="4" y="9" width="8" height="3" fill="#2d8a68" />
          <rect x="6" y="12" width="4" height="2" fill="#2d8a68" />
          <rect x="7" y="14" width="2" height="1" fill="#2d8a68" />
          <rect x="4" y="3" width="8" height="5" fill="#43b58b" />
          <rect x="7" y="4" width="2" height="6" fill="#f8f1e3" />
          <rect x="5" y="6" width="6" height="2" fill="#f8f1e3" />
        </svg>
      )
    case 'lock':
      return (
        <svg {...props}>
          <rect x="5" y="2" width="6" height="2" fill="#cbb89d" />
          <rect x="4" y="4" width="2" height="3" fill="#cbb89d" />
          <rect x="10" y="4" width="2" height="3" fill="#cbb89d" />
          <rect x="3" y="7" width="10" height="7" fill="#d49a2a" />
          <rect x="4" y="8" width="8" height="5" fill="#f2d27a" />
          <rect x="7" y="9" width="2" height="3" fill="#2b1b10" />
        </svg>
      )
    case 'journal':
      return (
        <svg {...props}>
          <rect x="3" y="2" width="10" height="12" fill="#8f2924" />
          <rect x="2" y="2" width="2" height="12" fill="#571512" />
          <rect x="5" y="4" width="6" height="3" fill="#f4ead5" />
          <rect x="6" y="5" width="4" height="1" fill="#8f2924" />
          <rect x="5" y="9" width="6" height="1" fill="#f2d27a" />
          <rect x="5" y="11" width="4" height="1" fill="#f2d27a" />
        </svg>
      )
    case 'scale':
      return (
        <svg {...props}>
          <rect x="7" y="2" width="2" height="10" fill="#d49a2a" />
          <rect x="3" y="4" width="10" height="2" fill="#f2d27a" />
          <rect x="2" y="6" width="3" height="3" fill="#cbb89d" />
          <rect x="11" y="6" width="3" height="3" fill="#cbb89d" />
          <rect x="4" y="12" width="8" height="2" fill="#8c5f12" />
        </svg>
      )
    case 'key':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="5" height="5" fill="#f2d27a" />
          <rect x="4" y="6" width="3" height="3" fill="#241811" />
          <rect x="8" y="7" width="6" height="2" fill="#d49a2a" />
          <rect x="11" y="9" width="1" height="2" fill="#d49a2a" />
          <rect x="13" y="9" width="1" height="3" fill="#d49a2a" />
        </svg>
      )
    case 'network':
      return (
        <svg {...props}>
          <rect x="6" y="2" width="4" height="3" fill="#d49a2a" />
          <rect x="2" y="10" width="4" height="3" fill="#2d8a68" />
          <rect x="10" y="10" width="4" height="3" fill="#c94038" />
          <rect x="7" y="5" width="2" height="3" fill="#f4ead5" />
          <rect x="4" y="8" width="8" height="1" fill="#f4ead5" />
          <rect x="4" y="8" width="1" height="2" fill="#f4ead5" />
          <rect x="11" y="8" width="1" height="2" fill="#f4ead5" />
        </svg>
      )
  }
}

export const StudyDiagram: React.FC<{ diagramId: NonNullable<EvidenceCard['diagramId']> }> = ({
  diagramId,
}) => {
  switch (diagramId) {
    case 'research-pipeline':
      return (
        <div className="study-diagram-wrap">
          <svg viewBox="0 0 560 132" className="study-diagram-svg" role="img" aria-label="5-Step Linguistic Research Process">
            <rect x="0" y="0" width="560" height="132" rx="4" fill="#1c130d" stroke="#c89b3c" strokeWidth="2" />
            {[
              { x: 14, num: '01', title: 'QUESTION', sub: 'Relevant, Specific, Feasible', color: '#d49a2a' },
              { x: 124, num: '02', title: 'HYPOTHESIS', sub: 'Testable & S.M.A.R.T.', color: '#c96f32' },
              { x: 234, num: '03', title: 'METHODOLOGY', sub: 'Design, Collect, Analyze', color: '#2d8a68' },
              { x: 344, num: '04', title: 'SOURCES', sub: 'Primary / Sec. / Tertiary', color: '#3b78b5' },
              { x: 454, num: '05', title: 'RIGOR', sub: 'Ethics, Validity, Theory', color: '#a84242' },
            ].map((s, idx) => (
              <g key={s.num}>
                <rect x={s.x} y="24" width="94" height="84" fill="#2a1d14" stroke={s.color} strokeWidth="2" />
                <rect x={s.x} y="24" width="94" height="22" fill={s.color} />
                <text x={s.x + 47} y="39" textAnchor="middle" fill="#160f0a" fontSize="11" fontWeight="700" fontFamily="monospace">
                  {s.num} · {s.title}
                </text>
                <text x={s.x + 47} y="66" textAnchor="middle" fill="#f8f1e3" fontSize="10" fontFamily="sans-serif">
                  {s.sub.split(',')[0]}
                </text>
                {s.sub.includes(',') && (
                  <text x={s.x + 47} y="82" textAnchor="middle" fill="#cbb89d" fontSize="9.5" fontFamily="sans-serif">
                    {s.sub.split(',').slice(1).join(',').trim()}
                  </text>
                )}
                {idx < 4 && (
                  <polygon
                    points={`${s.x + 98},60 ${s.x + 106},66 ${s.x + 98},72`}
                    fill="#f2d27a"
                  />
                )}
              </g>
            ))}
          </svg>
        </div>
      )

    case 'methodology-map':
      return (
        <div className="study-diagram-wrap">
          <svg viewBox="0 0 560 156" className="study-diagram-svg" role="img" aria-label="Quantitative, Qualitative, and Mixed Methods">
            <rect x="0" y="0" width="560" height="156" rx="4" fill="#1c130d" stroke="#c89b3c" strokeWidth="2" />
            {/* Quant */}
            <rect x="16" y="18" width="166" height="120" fill="#1d2b36" stroke="#4ca6d8" strokeWidth="2" />
            <rect x="16" y="18" width="166" height="24" fill="#4ca6d8" />
            <text x="99" y="34" textAnchor="middle" fill="#10151c" fontSize="11" fontWeight="700" fontFamily="monospace">QUANTITATIVE</text>
            <text x="99" y="62" textAnchor="middle" fill="#f8f1e3" fontSize="11" fontWeight="600">Numerical Data</text>
            <text x="99" y="82" textAnchor="middle" fill="#b8d5e8" fontSize="10">Patterns &amp; Trends</text>
            <text x="99" y="102" textAnchor="middle" fill="#b8d5e8" fontSize="10">Surveys · Corpus Stats</text>
            <text x="99" y="122" textAnchor="middle" fill="#8bb9d6" fontSize="9.5">Statistical Analysis</text>

            {/* Mixed */}
            <rect x="197" y="28" width="166" height="100" fill="#2c2416" stroke="#d49a2a" strokeWidth="2.5" />
            <rect x="197" y="28" width="166" height="24" fill="#d49a2a" />
            <text x="280" y="44" textAnchor="middle" fill="#160f0a" fontSize="11" fontWeight="700" fontFamily="monospace">MIXED METHODS</text>
            <text x="280" y="74" textAnchor="middle" fill="#fff5cf" fontSize="11" fontWeight="600">Quant + Qual Combined</text>
            <text x="280" y="95" textAnchor="middle" fill="#e6cfa0" fontSize="10">Comprehensive Picture</text>
            <text x="280" y="113" textAnchor="middle" fill="#cbb89d" fontSize="9.5">Numbers + Lived Meaning</text>

            {/* Qual */}
            <rect x="378" y="18" width="166" height="120" fill="#182b23" stroke="#3a9b6c" strokeWidth="2" />
            <rect x="378" y="18" width="166" height="24" fill="#3a9b6c" />
            <text x="461" y="34" textAnchor="middle" fill="#0d1c15" fontSize="11" fontWeight="700" fontFamily="monospace">QUALITATIVE</text>
            <text x="461" y="62" textAnchor="middle" fill="#f8f1e3" fontSize="11" fontWeight="600">Non-Numerical Data</text>
            <text x="461" y="82" textAnchor="middle" fill="#b7e8d0" fontSize="10">Meanings &amp; Experiences</text>
            <text x="461" y="102" textAnchor="middle" fill="#b7e8d0" fontSize="10">Interviews · Observations</text>
            <text x="461" y="122" textAnchor="middle" fill="#89cca9" fontSize="9.5">Discourse / Conv. Analysis</text>
          </svg>
        </div>
      )

    case 'sources-pyramid':
      return (
        <div className="study-diagram-wrap">
          <svg viewBox="0 0 560 162" className="study-diagram-svg" role="img" aria-label="Primary, Secondary, and Tertiary Research Sources">
            <rect x="0" y="0" width="560" height="162" rx="4" fill="#1c130d" stroke="#c89b3c" strokeWidth="2" />
            {/* Tier 1: Primary */}
            <rect x="24" y="14" width="512" height="40" fill="#2e2012" stroke="#f2d27a" strokeWidth="2" />
            <rect x="24" y="14" width="136" height="40" fill="#d49a2a" />
            <text x="92" y="38" textAnchor="middle" fill="#160f0a" fontSize="12" fontWeight="700" fontFamily="monospace">1. PRIMARY</text>
            <text x="174" y="31" fill="#fff5cf" fontSize="11" fontWeight="600">Original Research &amp; Raw Linguistic Data</text>
            <text x="174" y="46" fill="#d8c6aa" fontSize="10">Journal articles · Original books · Conference papers · Speech recordings</text>

            {/* Tier 2: Secondary */}
            <rect x="24" y="62" width="512" height="40" fill="#1b2b24" stroke="#3a9b6c" strokeWidth="2" />
            <rect x="24" y="62" width="136" height="40" fill="#2d8a68" />
            <text x="92" y="86" textAnchor="middle" fill="#f8f1e3" fontSize="12" fontWeight="700" fontFamily="monospace">2. SECONDARY</text>
            <text x="174" y="79" fill="#e6faef" fontSize="11" fontWeight="600">Interpretations &amp; Analyses of Primary Sources</text>
            <text x="174" y="94" fill="#a8d8c1" fontSize="10">Literature reviews · Textbooks · Encyclopedias</text>

            {/* Tier 3: Tertiary */}
            <rect x="24" y="110" width="512" height="40" fill="#1c2530" stroke="#4ca6d8" strokeWidth="2" />
            <rect x="24" y="110" width="136" height="40" fill="#3b78b5" />
            <text x="92" y="134" textAnchor="middle" fill="#f8f1e3" fontSize="12" fontWeight="700" fontFamily="monospace">3. TERTIARY</text>
            <text x="174" y="127" fill="#e6f2fc" fontSize="11" fontWeight="600">Directories &amp; Pointers to Primary / Secondary</text>
            <text x="174" y="142" fill="#a8cce8" fontSize="10">Bibliographies · Citation indexes · Academic databases (JSTOR, Web of Science)</text>
          </svg>
        </div>
      )

    case 'privacy-shield':
      return (
        <div className="study-diagram-wrap">
          <svg viewBox="0 0 560 156" className="study-diagram-svg" role="img" aria-label="Anonymization vs Pseudonymization Comparison">
            <rect x="0" y="0" width="560" height="156" rx="4" fill="#1c130d" stroke="#c89b3c" strokeWidth="2" />
            {/* Left: Anonymization */}
            <rect x="18" y="18" width="252" height="120" fill="#192921" stroke="#3a9b6c" strokeWidth="2" />
            <rect x="18" y="18" width="252" height="26" fill="#2d8a68" />
            <text x="144" y="35" textAnchor="middle" fill="#f8f1e3" fontSize="11.5" fontWeight="700" fontFamily="monospace">ANONYMIZATION</text>
            <text x="144" y="62" textAnchor="middle" fill="#f8f1e3" fontSize="11" fontWeight="600">REMOVES all identifiers</text>
            <rect x="42" y="76" width="204" height="26" fill="#101c16" stroke="#3a9b6c" />
            <text x="144" y="93" textAnchor="middle" fill="#8df0c4" fontSize="10.5" fontFamily="monospace">"Ahmed, Cairo" → [DELETED]</text>
            <text x="144" y="124" textAnchor="middle" fill="#b4dbc8" fontSize="10">No name, address, or link remains</text>

            {/* Right: Pseudonymization */}
            <rect x="290" y="18" width="252" height="120" fill="#2d2214" stroke="#d49a2a" strokeWidth="2" />
            <rect x="290" y="18" width="252" height="26" fill="#d49a2a" />
            <text x="416" y="35" textAnchor="middle" fill="#160f0a" fontSize="11.5" fontWeight="700" fontFamily="monospace">PSEUDONYMIZATION</text>
            <text x="416" y="62" textAnchor="middle" fill="#fff5cf" fontSize="11" fontWeight="600">REPLACES identifiers with codes</text>
            <rect x="314" y="76" width="204" height="26" fill="#1c140c" stroke="#d49a2a" />
            <text x="416" y="93" textAnchor="middle" fill="#f2d27a" fontSize="10.5" fontFamily="monospace">"Ahmed" → [Speaker_04]</text>
            <text x="416" y="124" textAnchor="middle" fill="#dec89e" fontSize="10">Needs Secure Storage &amp; Agreements!</text>
          </svg>
        </div>
      )

    case 'journal-compass':
      return (
        <div className="study-diagram-wrap">
          <svg viewBox="0 0 560 144" className="study-diagram-svg" role="img" aria-label="5 Factors for Evaluating Journal Quality">
            <rect x="0" y="0" width="560" height="144" rx="4" fill="#1c130d" stroke="#c89b3c" strokeWidth="2" />
            <text x="280" y="24" textAnchor="middle" fill="#f2d27a" fontSize="11.5" fontWeight="700" fontFamily="monospace">
              5 FACTORS FOR EVALUATING ACADEMIC JOURNAL QUALITY
            </text>
            {[
              { x: 14, num: '1', t: 'Impact Factor', d: 'Avg. citations\nper article', c: '#d49a2a' },
              { x: 122, num: '2', t: 'Peer Review', d: 'Expert check\nbefore print', c: '#2d8a68' },
              { x: 230, num: '3', t: 'Editorial Board', d: 'Experienced\nscholars', c: '#3b78b5' },
              { x: 338, num: '4', t: 'Citation Index', d: 'Widely cited &\ninfluential', c: '#c96f32' },
              { x: 446, num: '5', t: 'Publisher', d: 'High quality\ncontrol rep.', c: '#a84242' },
            ].map((item) => (
              <g key={item.num}>
                <rect x={item.x} y="38" width="98" height="90" fill="#2a1d14" stroke={item.c} strokeWidth="2" />
                <rect x={item.x} y="38" width="98" height="22" fill={item.c} />
                <text x={item.x + 49} y="53" textAnchor="middle" fill="#160f0a" fontSize="10" fontWeight="700" fontFamily="monospace">
                  {item.t}
                </text>
                {item.d.split('\n').map((line, i) => (
                  <text
                    key={i}
                    x={item.x + 49}
                    y={82 + i * 16}
                    textAnchor="middle"
                    fill="#f8f1e3"
                    fontSize="10.5"
                  >
                    {line}
                  </text>
                ))}
              </g>
            ))}
          </svg>
        </div>
      )

    case 'access-routes':
      return (
        <div className="study-diagram-wrap">
          <svg viewBox="0 0 560 132" className="study-diagram-svg" role="img" aria-label="4 Ways to Access Journal Articles">
            <rect x="0" y="0" width="560" height="132" rx="4" fill="#1c130d" stroke="#c89b3c" strokeWidth="2" />
            {[
              { x: 16, t: '1. University Library', d: 'Subscribed databases\n& campus portal', c: '#3b78b5' },
              { x: 150, t: '2. Direct Purchase', d: 'Buy single article or\npublisher subscription', c: '#c96f32' },
              { x: 284, t: '3. Open Access', d: '100% Free online —\nno paywall needed', c: '#2d8a68' },
              { x: 418, t: '4. Interlibrary Loan', d: 'Request unsubscribed\njournals via library!', c: '#d49a2a' },
            ].map((item) => (
              <g key={item.t}>
                <rect x={item.x} y="18" width="126" height="96" fill="#261a12" stroke={item.c} strokeWidth="2" />
                <rect x={item.x} y="18" width="126" height="24" fill={item.c} />
                <text x={item.x + 63} y="34" textAnchor="middle" fill="#120c08" fontSize="10" fontWeight="700" fontFamily="monospace">
                  {item.t}
                </text>
                {item.d.split('\n').map((line, i) => (
                  <text
                    key={i}
                    x={item.x + 63}
                    y={66 + i * 18}
                    textAnchor="middle"
                    fill="#f8f1e3"
                    fontSize="10.5"
                  >
                    {line}
                  </text>
                ))}
              </g>
            ))}
          </svg>
        </div>
      )
  }
}
