import { useState, useEffect } from 'react'
import './App.css'
import Calendar from './components/Calendar'
import HabitManager from './components/HabitManager'
import Statistics from './components/Statistics'
import { loadFromLocalStorage, saveToLocalStorage } from './utils/storage'

function App() {
  const [habits, setHabits] = useState([])
  const [completions, setCompletions] = useState({})
  const [currentDate, setCurrentDate] = useState(new Date())
  const [showHabitManager, setShowHabitManager] = useState(false)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = loadFromLocalStorage()
    if (savedData) {
      setHabits(savedData.habits || [])
      setCompletions(savedData.completions || {})
    }
  }, [])

  // Save data to localStorage whenever it changes
  useEffect(() => {
    saveToLocalStorage({ habits, completions })
  }, [habits, completions])

  const addHabit = (habit) => {
    const newHabit = {
      id: Date.now().toString(),
      ...habit,
      createdAt: new Date().toISOString()
    }
    setHabits([...habits, newHabit])
  }

  const editHabit = (id, updatedHabit) => {
    setHabits(habits.map(h => h.id === id ? { ...h, ...updatedHabit } : h))
  }

  const deleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id))
    // Clean up completions for deleted habit
    const newCompletions = { ...completions }
    Object.keys(newCompletions).forEach(date => {
      if (newCompletions[date][id]) {
        delete newCompletions[date][id]
      }
      if (Object.keys(newCompletions[date]).length === 0) {
        delete newCompletions[date]
      }
    })
    setCompletions(newCompletions)
  }

  const toggleCompletion = (date, habitId) => {
    const dateKey = date.toISOString().split('T')[0]
    const newCompletions = { ...completions }
    
    if (!newCompletions[dateKey]) {
      newCompletions[dateKey] = {}
    }
    
    newCompletions[dateKey][habitId] = !newCompletions[dateKey][habitId]
    
    setCompletions(newCompletions)
  }

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(currentDate.getMonth() + direction)
    setCurrentDate(newDate)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎯 Habit Tracker</h1>
        <p className="tagline">Build better habits, one day at a time</p>
      </header>

      <main className="app-main">
        <div className="app-container">
          <div className="top-section">
            <button 
              className="btn-primary"
              onClick={() => setShowHabitManager(!showHabitManager)}
            >
              {showHabitManager ? 'Close' : 'Manage Habits'}
            </button>
          </div>

          {showHabitManager && (
            <HabitManager
              habits={habits}
              onAdd={addHabit}
              onEdit={editHabit}
              onDelete={deleteHabit}
            />
          )}

          {habits.length === 0 ? (
            <div className="empty-state">
              <h2>Welcome to Habit Tracker! 👋</h2>
              <p>Start by adding your first habit using the "Manage Habits" button above.</p>
            </div>
          ) : (
            <>
              <Calendar
                currentDate={currentDate}
                habits={habits}
                completions={completions}
                onToggleCompletion={toggleCompletion}
                onNavigateMonth={navigateMonth}
              />

              <Statistics
                habits={habits}
                completions={completions}
                currentDate={currentDate}
              />
            </>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with React • Data saved locally in your browser</p>
      </footer>
    </div>
  )
}

export default App

