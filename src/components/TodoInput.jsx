import { useState } from 'react'
import PrioritySelector from './PrioritySelector'

function TodoInput({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      onAdd(text.trim(), priority)
      setText('')
      setPriority('medium')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-4 mb-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="添加新的待办事项..."
          className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100 transition-all text-gray-700 placeholder-gray-400"
        />
        <div className="flex gap-2 sm:gap-3">
          <PrioritySelector value={priority} onChange={setPriority} />
          <button
            type="submit"
            className="flex-1 sm:flex-none px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-purple-600 transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
          >
            添加
          </button>
        </div>
      </div>
    </form>
  )
}

export default TodoInput
