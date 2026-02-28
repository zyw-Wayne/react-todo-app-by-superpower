function FilterBar({ filter, onFilterChange }) {
  const filters = [
    { value: 'all', label: '全部', icon: '📋' },
    { value: 'active', label: '进行中', icon: '⏳' },
    { value: 'completed', label: '已完成', icon: '✅' }
  ]

  return (
    <div className="flex gap-2 mb-4 bg-white/50 backdrop-blur-sm rounded-xl p-1">
      {filters.map((f) => (
        <button
          key={f.value}
          type="button"
          onClick={() => onFilterChange(f.value)}
          className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            filter === f.value
              ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white shadow-md'
              : 'text-gray-600 hover:bg-white hover:shadow-sm'
          }`}
        >
          <span className="mr-1">{f.icon}</span>
          <span className="hidden sm:inline">{f.label}</span>
          <span className="sm:hidden">{f.label.slice(0, 1)}</span>
        </button>
      ))}
    </div>
  )
}

export default FilterBar
