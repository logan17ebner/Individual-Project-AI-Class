export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-5">
      {/* Animated ring */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-navy-600" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-gold-500 animate-spin" />
      </div>

      <div className="text-center">
        <p className="text-gold-400 font-semibold text-lg">Generating Development Brief</p>
        <p className="text-navy-300 text-sm mt-1">
          Analyzing market data and investment parameters…
        </p>
      </div>
    </div>
  )
}
