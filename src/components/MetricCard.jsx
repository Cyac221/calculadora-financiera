function MetricCard({ label, value, type }) {
  const colors = {
    positive: 'text-emerald-400',
    negative: 'text-red-400',
    neutral:  'text-white',
  }

  const color = colors[type] || colors.neutral

  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <p className={`text-xl font-semibold ${color}`}>{value}</p>
    </div>
  )
}

export default MetricCard