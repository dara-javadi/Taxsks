import React, { useState, useEffect } from 'react'
import { jd2j, j2d } from 'jalaali-js'

function App() {
  const [tasks, setTasks] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [taskName, setTaskName] = useState('')
  const [selectedDate, setSelectedDate] = useState(getCurrentJalaliDate())

  // Get current Jalali date
  function getCurrentJalaliDate() {
    const today = new Date()
    const gy = today.getFullYear()
    const gm = today.getMonth() + 1
    const gd = today.getDate()
    const jd = jd2j(gy, gm, gd)
    return `${jd[0]}-${String(jd[1]).padStart(2, '0')}-${String(jd[2]).padStart(2, '0')}`
  }

  // Convert Jalali date to display format
  function formatJalaliDate(dateStr) {
    const [y, m, d] = dateStr.split('-').map(Number)
    const months = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند']
    return `${d} ${months[m - 1]} ${y}`
  }

  // Load tasks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('tasks')
    if (saved) {
      setTasks(JSON.parse(saved))
    }
  }, [])

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Add new task
  function addTask() {
    if (!taskName.trim()) return
    
    const newTask = {
      id: Date.now(),
      name: taskName,
      date: selectedDate,
      completed: false
    }
    
    setTasks([...tasks, newTask])
    setTaskName('')
    setSelectedDate(getCurrentJalaliDate())
    setShowModal(false)
  }

  // Toggle task completion
  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  // Delete task
  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // Separate active and completed tasks
  const activeTasks = tasks.filter(t => !t.completed)
  const completedTasks = tasks.filter(t => t.completed)

  return (
    <div className="app">
      <header className="header">
        <h1>مدیریت تسک‌ها</h1>
      </header>

      <main className="container">
        {/* Active Tasks Section */}
        <section className="tasks-section">
          <h2 className="section-title">تسک‌های فعال ({activeTasks.length})</h2>
          <div className="tasks-list">
            {activeTasks.length === 0 ? (
              <p className="empty-state">هیچ تسکی موجود نیست</p>
            ) : (
              activeTasks.map(task => (
                <div key={task.id} className="task-item">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="task-checkbox"
                  />
                  <div className="task-content">
                    <span className="task-name">{task.name}</span>
                    <span className="task-date">{formatJalaliDate(task.date)}</span>
                  </div>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="delete-btn"
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Completed Tasks Section */}
        {completedTasks.length > 0 && (
          <section className="tasks-section">
            <h2 className="section-title">تسک‌های تمام شده ({completedTasks.length})</h2>
            <div className="tasks-list">
              {completedTasks.map(task => (
                <div key={task.id} className="task-item completed">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="task-checkbox"
                  />
                  <div className="task-content">
                    <span className="task-name">{task.name}</span>
                    <span className="task-date">{formatJalaliDate(task.date)}</span>
                  </div>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="delete-btn"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Add Button */}
      <button className="add-btn" onClick={() => setShowModal(true)}>
        + افزودن تسک
      </button>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>افزودن تسک جدید</h2>
            
            <input
              type="text"
              placeholder="نام تسک"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              className="modal-input"
              autoFocus
            />
            
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="modal-input"
            />
            
            <div className="modal-buttons">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>
                انصراف
              </button>
              <button className="btn-add" onClick={addTask}>
                افزودن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
