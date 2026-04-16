import Anthropic from '@anthropic-ai/sdk'

const BUDGET_LABELS = {
  under_1m: 'Under $1 million',
  '1m_5m': '$1 million – $5 million',
  '5m_20m': '$5 million – $20 million',
  '20m_50m': '$20 million – $50 million',
  '50m_100m': '$50 million – $100 million',
  over_100m: 'Over $100 million',
}

export async function generateBrief({ location, budget, propertyType, demographic }) {
  const apiKey = localStorage.getItem('anthropic_api_key')
  if (!apiKey) throw new Error('No API key set.')

  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true })

  const budgetLabel = BUDGET_LABELS[budget] ?? budget

  const message = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 1024,
    system: `You are a senior real estate development consultant with 20 years of experience across residential, commercial, and mixed-use projects in major US markets. You produce sharp, data-informed, and commercially credible development briefs. Your writing is concise and professional — suitable for institutional investors and development partners.`,
    messages: [
      {
        role: 'user',
        content: `Generate a real estate development concept for the following parameters:

- Location: ${location}
- Total Budget: ${budgetLabel}
- Property Type: ${propertyType}
- Target Demographic: ${demographic}

Return ONLY a valid JSON object — no markdown, no explanation — with exactly these keys:

{
  "project_name": "A distinctive, market-ready project name (4–7 words)",
  "concept_summary": "A 3–5 sentence overview of the development concept, positioning, and key value proposition",
  "target_market": "2–4 sentences describing the specific buyer/tenant profile, their lifestyle drivers, and why this project meets their needs",
  "design_direction": "2–4 sentences on the architectural style, material palette, amenities, and spatial experience",
  "roi_rationale": "3–5 sentences covering expected yield, exit strategy, market comparables, and the core investment thesis",
  "key_risks": ["Array of 3–5 concise risk phrases, each under 10 words"],
  "recommended_next_step": "One specific, actionable next step the developer should take immediately"
}`,
      },
    ],
  })

  const rawText = message.content[0]?.text ?? ''
  const jsonText = rawText.replace(/```(?:json)?\n?/g, '').trim()
  const brief = JSON.parse(jsonText)

  const required = [
    'project_name', 'concept_summary', 'target_market', 'design_direction',
    'roi_rationale', 'key_risks', 'recommended_next_step',
  ]
  const missing = required.filter((k) => !(k in brief))
  if (missing.length > 0) throw new Error(`Incomplete response (missing: ${missing.join(', ')}).`)

  return brief
}
