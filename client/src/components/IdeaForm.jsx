const PROPERTY_TYPES = [
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'mixed-use', label: 'Mixed-Use' },
  { value: 'industrial', label: 'Industrial' },
  { value: 'hospitality', label: 'Hospitality' },
]

const BUDGET_RANGES = [
  { value: 'under_1m', label: 'Under $1M' },
  { value: '1m_5m', label: '$1M – $5M' },
  { value: '5m_20m', label: '$5M – $20M' },
  { value: '20m_50m', label: '$20M – $50M' },
  { value: '50m_100m', label: '$50M – $100M' },
  { value: 'over_100m', label: 'Over $100M' },
]

const DEMOGRAPHICS = [
  { value: 'young_professionals', label: 'Young Professionals (25–34)' },
  { value: 'families', label: 'Families with Children' },
  { value: 'affluent_buyers', label: 'Affluent / Luxury Buyers' },
  { value: 'retirees', label: 'Retirees & Empty-Nesters' },
  { value: 'students', label: 'Students & Young Adults' },
  { value: 'corporate_tenants', label: 'Corporate / Business Tenants' },
  { value: 'tourists', label: 'Tourists & Short-Term Visitors' },
]

export default function IdeaForm({ onSubmit, isLoading }) {
  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.target)
    onSubmit({
      location: data.get('location'),
      budget: data.get('budget'),
      propertyType: data.get('propertyType'),
      demographic: data.get('demographic'),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Location */}
      <div>
        <label htmlFor="location" className="form-label">
          Location
        </label>
        <input
          id="location"
          name="location"
          type="text"
          required
          placeholder="e.g. Austin, TX  ·  Miami Beach, FL  ·  Downtown Chicago"
          className="form-input"
        />
      </div>

      {/* Budget Range */}
      <div>
        <label htmlFor="budget" className="form-label">
          Total Budget Range
        </label>
        <div className="relative">
          <select id="budget" name="budget" required className="form-select">
            <option value="" disabled selected>
              Select a budget range
            </option>
            {BUDGET_RANGES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
            <svg className="w-4 h-4 text-navy-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Property Type */}
      <div>
        <label className="form-label">Property Type</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {PROPERTY_TYPES.map(({ value, label }) => (
            <label
              key={value}
              className="flex items-center gap-2.5 bg-navy-700 border border-navy-600 rounded-lg px-3.5 py-2.5 cursor-pointer
                         hover:border-gold-600 transition-colors duration-150 has-[:checked]:border-gold-500
                         has-[:checked]:bg-navy-600"
            >
              <input
                type="radio"
                name="propertyType"
                value={value}
                required
                className="accent-gold-500 w-4 h-4 shrink-0"
              />
              <span className="text-sm text-navy-100 select-none">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Target Demographic */}
      <div>
        <label htmlFor="demographic" className="form-label">
          Target Demographic
        </label>
        <div className="relative">
          <select id="demographic" name="demographic" required className="form-select">
            <option value="" disabled selected>
              Select a target demographic
            </option>
            {DEMOGRAPHICS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
            <svg className="w-4 h-4 text-navy-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="pt-2">
        <button type="submit" disabled={isLoading} className="btn-primary w-full text-base">
          {isLoading ? 'Generating…' : 'Generate Development Brief'}
        </button>
      </div>
    </form>
  )
}
