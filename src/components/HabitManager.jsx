import { useState } from 'react'
import './HabitManager.css'

const PRESET_COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
  '#FFEAA7', '#DFE6E9', '#A29BFE', '#FD79A8',
  '#6C5CE7', '#00B894', '#FDCB6E', '#E17055'
]

const HabitManager = ({ habits, onAdd, onEdit, onDelete }) => {
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: PRESET_COLORS[0],
    frequency: 'daily'
  })

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      color: PRESET_COLORS[0],
      frequency: 'daily'
    })
    setIsAdding(false)
    setEditingId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name.trim()) {
      alert('Please enter a habit name')
      return
    }

    if (editingId) {
      onEdit(editingId, formData)
    } else {
      onAdd(formData)
    }
    
    resetForm()
  }

  const handleEdit = (habit) => {
    setFormData({
      name: habit.name,
      description: habit.description || '',
      color: habit.color,
      frequency: habit.frequency
    })
    setEditingId(habit.id)
    setIsAdding(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this habit? All associated data will be lost.')) {
      onDelete(id)
    }
  }

  return (
    <div className="habit-manager">
      <div className="habit-manager-header">
        <h2>Manage Your Habits</h2>
        {!isAdding && (
          <button 
            className="btn-add"
            onClick={() => setIsAdding(true)}
          >
            + Add New Habit
          </button>
        )}
      </div>

      {isAdding && (
        <form className="habit-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="habit-name">Habit Name *</label>
            <input
              id="habit-name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Morning Exercise"
              maxLength={50}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="habit-description">Description</label>
            <textarea
              id="habit-description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Optional: Add details about your habit"
              maxLength={200}
              rows={3}
            />
          </div>

          <div className="form-group">
            <label>Color</label>
            <div className="color-picker">
              {PRESET_COLORS.map(color => (
                <button
                  key={color}
                  type="button"
                  className={`color-option ${formData.color === color ? 'selected' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setFormData({ ...formData, color })}
                  aria-label={`Select color ${color}`}
                />
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editingId ? 'Update Habit' : 'Create Habit'}
            </button>
            <button 
              type="button" 
              className="btn-secondary"
              onClick={resetForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="habits-list">
        {habits.length === 0 ? (
          <p className="empty-message">No habits yet. Create your first one!</p>
        ) : (
          habits.map(habit => (
            <div key={habit.id} className="habit-card">
              <div 
                className="habit-color-indicator" 
                style={{ backgroundColor: habit.color }}
              />
              <div className="habit-info">
                <h3>{habit.name}</h3>
                {habit.description && <p>{habit.description}</p>}
              </div>
              <div className="habit-actions">
                <button 
                  className="btn-icon"
                  onClick={() => handleEdit(habit)}
                  title="Edit habit"
                >
                  ✏️
                </button>
                <button 
                  className="btn-icon"
                  onClick={() => handleDelete(habit.id)}
                  title="Delete habit"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default HabitManager

