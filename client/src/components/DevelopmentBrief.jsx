import { useState } from 'react'

function BriefSection({ label, children }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-widest uppercase text-gold-500 mb-1.5">
        {label}
      </p>
      {children}
    </div>
  )
}

function RiskBadge({ text }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-navy-700 border border-navy-500 text-navy-100
                     text-sm rounded-full px-3 py-1">
      <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
      {text}
    </span>
  )
}

export default function DevelopmentBrief({ brief, inputs, onGenerateAnother }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    const text = formatBriefAsText(brief, inputs)
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="card overflow-hidden">
      {/* Report header bar */}
      <div className="bg-gradient-to-r from-navy-700 to-navy-800 border-b border-navy-600 px-6 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-gold-500 mb-1">
              Development Brief
            </p>
            <h2 className="text-2xl font-bold text-white leading-tight">
              {brief.project_name}
            </h2>
            <div className="flex flex-wrap gap-2 mt-3">
              <MetaChip icon={<LocationIcon />} label={inputs.location} />
              <MetaChip icon={<TypeIcon />} label={capitalise(inputs.propertyType)} />
              <MetaChip icon={<BudgetIcon />} label={formatBudget(inputs.budget)} />
            </div>
          </div>
          {/* Watermark badge */}
          <div className="hidden sm:flex flex-col items-center text-center shrink-0">
            <div className="w-12 h-12 rounded-full border-2 border-gold-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className="text-gold-600 text-xs font-medium mt-1">AI Brief</span>
          </div>
        </div>
      </div>

      {/* Report body */}
      <div className="px-6 py-6 space-y-6">

        <BriefSection label="Concept Summary">
          <p className="text-navy-100 leading-relaxed">{brief.concept_summary}</p>
        </BriefSection>

        <div className="section-divider" />

        <div className="grid sm:grid-cols-2 gap-6">
          <BriefSection label="Target Market">
            <p className="text-navy-100 leading-relaxed">{brief.target_market}</p>
          </BriefSection>

          <BriefSection label="Design Direction">
            <p className="text-navy-100 leading-relaxed">{brief.design_direction}</p>
          </BriefSection>
        </div>

        <div className="section-divider" />

        <BriefSection label="Estimated ROI Rationale">
          <p className="text-navy-100 leading-relaxed">{brief.roi_rationale}</p>
        </BriefSection>

        <div className="section-divider" />

        <BriefSection label="Key Risks">
          <div className="flex flex-wrap gap-2 mt-1">
            {brief.key_risks.map((risk, i) => (
              <RiskBadge key={i} text={risk} />
            ))}
          </div>
        </BriefSection>

        <div className="section-divider" />

        <BriefSection label="Recommended Next Step">
          <div className="flex gap-3 bg-navy-700 border border-gold-700 rounded-lg px-4 py-3.5">
            <span className="text-gold-500 mt-0.5 shrink-0">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <p className="text-navy-100 leading-relaxed">{brief.recommended_next_step}</p>
          </div>
        </BriefSection>
      </div>

      {/* Footer actions */}
      <div className="border-t border-navy-600 px-6 py-4 flex flex-col sm:flex-row gap-3 justify-end">
        <button onClick={onGenerateAnother} className="btn-secondary">
          Generate Another
        </button>
        <button onClick={handleCopy} className="btn-primary flex items-center justify-center gap-2">
          {copied ? (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              Copy to Clipboard
            </>
          )}
        </button>
      </div>
    </div>
  )
}

/* ─── small helpers ───────────────────────────────────────── */

function MetaChip({ icon, label }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-navy-900/60 border border-navy-500
                     text-navy-200 text-xs rounded-full px-2.5 py-1">
      <span className="text-gold-500 w-3.5 h-3.5">{icon}</span>
      {label}
    </span>
  )
}

function LocationIcon() {
  return (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-3.5 h-3.5">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}

function TypeIcon() {
  return (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-3.5 h-3.5">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  )
}

function BudgetIcon() {
  return (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-3.5 h-3.5">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

function capitalise(str) {
  return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, '-')
}

function formatBudget(code) {
  const map = {
    under_1m: 'Under $1M',
    '1m_5m': '$1M – $5M',
    '5m_20m': '$5M – $20M',
    '20m_50m': '$20M – $50M',
    '50m_100m': '$50M – $100M',
    over_100m: 'Over $100M',
  }
  return map[code] ?? code
}

function formatBriefAsText(brief, inputs) {
  const risks = brief.key_risks.map((r) => `  • ${r}`).join('\n')
  return `DEVELOPMENT BRIEF
=================
Project Name: ${brief.project_name}
Location: ${inputs.location}
Property Type: ${capitalise(inputs.propertyType)}
Budget: ${formatBudget(inputs.budget)}
Target Demographic: ${inputs.demographic}

CONCEPT SUMMARY
${brief.concept_summary}

TARGET MARKET
${brief.target_market}

DESIGN DIRECTION
${brief.design_direction}

ESTIMATED ROI RATIONALE
${brief.roi_rationale}

KEY RISKS
${risks}

RECOMMENDED NEXT STEP
${brief.recommended_next_step}

— Generated by Real Estate Development Idea Generator`
}
