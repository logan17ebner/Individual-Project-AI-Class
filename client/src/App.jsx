import { useState } from 'react'
import IdeaForm from './components/IdeaForm'
import DevelopmentBrief from './components/DevelopmentBrief'
import LoadingSpinner from './components/LoadingSpinner'
import ApiKeySetup from './components/ApiKeySetup'
import { generateBrief } from './generateBrief'

export default function App() {
  const [hasKey, setHasKey] = useState(() => !!localStorage.getItem('anthropic_api_key'))
  const [status, setStatus] = useState('idle') // idle | loading | result | error
  const [brief, setBrief] = useState(null)
  const [lastInputs, setLastInputs] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(formData) {
    setStatus('loading')
    setLastInputs(formData)

    try {
      const result = await generateBrief(formData)
      setBrief(result)
      setStatus('result')
    } catch (err) {
      setErrorMsg(err.message ?? 'An unexpected error occurred.')
      setStatus('error')
    }
  }

  function handleReset() {
    setStatus('idle')
    setBrief(null)
    setErrorMsg('')
  }

  function handleClearKey() {
    localStorage.removeItem('anthropic_api_key')
    setHasKey(false)
    handleReset()
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <header className="border-b border-navy-700 bg-navy-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-gold-500 flex items-center justify-center">
              <svg className="w-4 h-4 text-navy-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className="font-semibold text-white tracking-tight">DevIdeaGen</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-navy-400 font-medium tracking-wide hidden sm:block">
              Real Estate Development Intelligence
            </span>
            {hasKey && (
              <button
                onClick={handleClearKey}
                className="text-xs text-navy-400 hover:text-gold-400 transition-colors"
              >
                Change API Key
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-10">

        {/* Hero */}
        {(status === 'idle' || status === 'error') && (
          <div className="mb-8 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Real Estate{' '}
              <span className="text-gold-400">Development</span>{' '}
              Idea Generator
            </h1>
            <p className="mt-3 text-navy-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              Enter your investment parameters and receive an AI-generated
              development concept — complete with ROI rationale and risk analysis.
            </p>
          </div>
        )}

        {/* API key setup */}
        {!hasKey && (
          <ApiKeySetup onSave={() => setHasKey(true)} />
        )}

        {/* Content area (only shown once key is set) */}
        {hasKey && (
          <>
            {status === 'idle' && (
              <div className="card p-6 sm:p-8">
                <IdeaForm onSubmit={handleSubmit} isLoading={false} />
              </div>
            )}

            {status === 'loading' && (
              <div className="card">
                <LoadingSpinner />
              </div>
            )}

            {status === 'error' && (
              <div className="space-y-6">
                <div className="bg-red-950/40 border border-red-700/50 rounded-xl px-5 py-4 flex gap-3 items-start">
                  <svg className="w-5 h-5 text-red-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  </svg>
                  <div>
                    <p className="text-red-300 font-semibold">Generation Failed</p>
                    <p className="text-red-400 text-sm mt-0.5">{errorMsg}</p>
                  </div>
                </div>
                <div className="card p-6 sm:p-8">
                  <IdeaForm onSubmit={handleSubmit} isLoading={false} />
                </div>
              </div>
            )}

            {status === 'result' && brief && (
              <div className="space-y-4">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 text-navy-300 hover:text-gold-400 text-sm transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  New Search
                </button>

                <DevelopmentBrief
                  brief={brief}
                  inputs={lastInputs}
                  onGenerateAnother={handleReset}
                />
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-navy-700 py-5 text-center">
        <p className="text-navy-500 text-xs">
          AI-generated briefs are for ideation purposes only — not financial or legal advice.
        </p>
      </footer>
    </div>
  )
}
