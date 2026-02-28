function PrioritySelector({ value, onChange }) {
  const priorities = [
    { value: 'high', label: '高', color: 'bg-red-500', ring: 'ring-red-400' },
    { value: 'medium', label: '中', color: 'bg-yellow-500', ring: 'ring-yellow-400' },
    { value: 'low', label: '低', color: 'bg-green-500', ring: 'ring-green-400' }
  ]

  return (
    <div className="flex gap-1">
      {priorities.map((p) => (
        <button
          key={p.value}
          type="button"
          onClick={() => onChange(p.value)}
          className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
            value === p.value
              ? `${p.color} text-white ring-2 ring-offset-2 ${p.ring} shadow-md`
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  )
}

export default PrioritySelector
