import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const name = localStorage.getItem('name')
  const navigate = useNavigate()

  useEffect(() => {
    loadTasks()
  }, [])

  async function loadTasks() {
    try {
      const res = await api.get('/tasks')
      setTasks(Array.isArray(res.data) ? res.data : [])
    } catch {
      navigate('/login')
    }
  }

  async function createTask(e) {
    e.preventDefault()
    if (!title) return
    await api.post('/tasks', { title, description, status: 'TODO' })
    setTitle('')
    setDescription('')
    loadTasks()
  }

  async function updateStatus(id, task, newStatus) {
    await api.put(`/tasks/${id}`, {
      title: task.title,
      description: task.description,
      status: newStatus
    })
    loadTasks()
  }

  async function deleteTask(id) {
    await api.delete(`/tasks/${id}`)
    loadTasks()
  }

  function logout() {
    localStorage.clear()
    navigate('/login')
  }

  const statusLabel = {
    TODO: 'A fazer',
    IN_PROGRESS: 'Em andamento',
    DONE: 'Concluído'
  }

  const statusColor = {
    TODO: 'bg-gray-700 text-gray-300',
    IN_PROGRESS: 'bg-blue-900 text-blue-300',
    DONE: 'bg-green-900 text-green-300'
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-3xl mx-auto px-4 py-8">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">TaskFlow</h1>
            <p className="text-gray-400">Olá, {name}!</p>
          </div>
          <button
            onClick={logout}
            className="text-sm text-gray-400 hover:text-white transition"
          >
            Sair
          </button>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Nova tarefa</h2>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Título"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="bg-gray-800 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Descrição (opcional)"
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="bg-gray-800 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={createTask}
              className="bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition"
            >
              Adicionar
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {tasks.length === 0 && (
            <p className="text-gray-500 text-center py-8">Nenhuma tarefa ainda. Crie uma!</p>
          )}
          {tasks.map(task => (
            <div key={task.id} className="bg-gray-900 rounded-xl p-4 flex justify-between items-start gap-4">
              <div className="flex-1">
                <p className="font-semibold">{task.title}</p>
                {task.description && <p className="text-gray-400 text-sm mt-1">{task.description}</p>}
                <span className={`text-xs px-2 py-1 rounded-full mt-2 inline-block ${statusColor[task.status]}`}>
                  {statusLabel[task.status]}
                </span>
              </div>
              <div className="flex flex-col gap-2 text-sm">
                {task.status !== 'IN_PROGRESS' && task.status !== 'DONE' && (
                  <button
                    onClick={() => updateStatus(task.id, task, 'IN_PROGRESS')}
                    className="text-blue-400 hover:text-blue-300 transition"
                  >
                    Iniciar
                  </button>
                )}
                {task.status !== 'DONE' && (
                  <button
                    onClick={() => updateStatus(task.id, task, 'DONE')}
                    className="text-green-400 hover:text-green-300 transition"
                  >
                    Concluir
                  </button>
                )}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-400 hover:text-red-300 transition"
                >
                  Deletar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}