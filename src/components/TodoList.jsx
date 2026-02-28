import TodoItem from './TodoItem'

function TodoList({ todos, onDelete, onToggle, onStartEdit, onSaveEdit, onCancelEdit, editingId, editText, onEditTextChange }) {
  if (todos.length === 0) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center">
        <div className="text-6xl mb-4">📭</div>
        <p className="text-gray-500 text-lg">暂无待办事项</p>
        <p className="text-gray-400 text-sm mt-2">添加一个任务开始你高效的一天</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onStartEdit={onStartEdit}
          onSaveEdit={onSaveEdit}
          onCancelEdit={onCancelEdit}
          editingId={editingId}
          editText={editText}
          onEditTextChange={onEditTextChange}
        />
      ))}
    </div>
  )
}

export default TodoList
