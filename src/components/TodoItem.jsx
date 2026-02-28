function TodoItem({ todo, onDelete, onToggle, onStartEdit, onSaveEdit, onCancelEdit, editingId, editText, onEditTextChange }) {
  const priorityColors = {
    high: 'bg-red-500',
    medium: 'bg-yellow-500',
    low: 'bg-green-500'
  }

  const priorityLabels = {
    high: '高',
    medium: '中',
    low: '低'
  }

  const isEditing = editingId === todo.id

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSaveEdit(todo.id)
    } else if (e.key === 'Escape') {
      onCancelEdit()
    }
  }

  return (
    <div className={`bg-white rounded-2xl shadow-md p-4 transition-all hover:shadow-xl hover:scale-[1.02] ${
      todo.completed ? 'opacity-75 bg-gray-50' : ''
    }`}>
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 text-purple-600 rounded-full border-2 border-gray-300 focus:ring-purple-500 cursor-pointer transition-all"
        />

        <span className={`w-3 h-3 rounded-full ${priorityColors[todo.priority]} shadow-sm`} title={`优先级：${priorityLabels[todo.priority]}`} />

        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => onEditTextChange(e.target.value)}
            onBlur={() => onSaveEdit(todo.id)}
            onKeyDown={handleKeyDown}
            className="flex-1 px-3 py-2 border-2 border-purple-300 rounded-xl focus:outline-none focus:border-purple-500"
            autoFocus
          />
        ) : (
          <span className={`flex-1 text-gray-700 ${todo.completed ? 'line-through text-gray-400' : ''}`}>
            {todo.text}
          </span>
        )}

        <span className={`px-2.5 py-1 rounded-full text-xs font-bold text-white ${priorityColors[todo.priority]} shadow-sm`}>
          {priorityLabels[todo.priority]}
        </span>

        {!isEditing && (
          <>
            <button
              onClick={() => onStartEdit(todo)}
              className="p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all"
              title="编辑"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
              title="删除"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TodoItem
