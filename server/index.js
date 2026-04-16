import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import Anthropic from '@anthropic-ai/sdk'

const app = express()
const PORT = process.env.PORT ?? 3001

// ── Middleware ────────────────────────────────────────────────
app.use(cors())
app.use(express.json())

// ── Anthropic client ─────────────────────────────────────────
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

// ── Budget label map ──────────────────────────────────────────
const BUDGET_LABELS = {
  under_1m: 'Under $1 million',
  '1m_5m': '$1 million – $5 million',
  '5m_20m': '$5 million – $20 million',
  '20m_50m': '$20 million – $50 million',
  '50m_100m': '$50 million – $100 million',
  over_100m: 'Over $100 million',
}

// ── POST /api/generate ────────────────────────────────────────
app.post('/api/generate', async (req, res) => {
  const { location, budget, propertyType, demographic } = req.body

  if (!location || !budget || !propertyType || !demographic) {
    return res.status(400).json({ error: 'All fields are required.' })
  }

  const budgetLabel = BUDGET_LABELS[budget] ?? budget

  const systemPrompt = `You are a senior real estate development consultant with 20 years of experience across residential, commercial, and mixed-use projects in major US markets. You produce sharp, data-informed, and commercially credible development briefs. Your writing is concise and professional — suitable for institutional investors and development partners.`

  const userPrompt = `Generate a real estate development concept for the following parameters:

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
}`

  try {
    const message = await anthropic.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
    })

    const rawText = message.content[0]?.text ?? ''

    let brief
    try {
      // Strip any accidental markdown fences
      const jsonText = rawText.replace(/```(?:json)?\n?/g, '').trim()
      brief = JSON.parse(jsonText)
    } catch {
      return res.status(502).json({ error: 'Model returned malformed JSON. Please try again.' })
    }

    // Validate required keys
    const required = [
      'project_name',
      'concept_summary',
      'target_market',
      'design_direction',
      'roi_rationale',
      'key_risks',
      'recommended_next_step',
    ]
    const missing = required.filter((k) => !(k in brief))
    if (missing.length > 0) {
      return res.status(502).json({ error: `Incomplete response from model (missing: ${missing.join(', ')}).` })
    }

    return res.json({ brief })
  } catch (err) {
    console.error('Anthropic API error:', err)

    if (err?.status === 401) {
      return res.status(502).json({ error: 'Invalid Anthropic API key. Check your .env file.' })
    }
    if (err?.status === 429) {
      return res.status(502).json({ error: 'Rate limit reached. Please wait a moment and try again.' })
    }

    return res.status(502).json({ error: 'Failed to generate brief. Please try again.' })
  }
})

// ── Health check ──────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

// ── Start ─────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
