import { getCalendarDays, getMonthName, formatDate, isToday } from '../utils/dateUtils'
import './Calendar.css'

const Calendar = ({ currentDate, habits, completions, onToggleCompletion, onNavigateMonth }) => {
  const calendarDays = getCalendarDays(currentDate)
  const monthName = getMonthName(currentDate)
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const getCompletionStatus = (date) => {
    if (!date) return null
    const dateKey = formatDate(date)
    const dayCompletions = completions[dateKey] || {}
    
    const completed = habits.filter(h => dayCompletions[h.id]).length
    const total = habits.length
    
    return { completed, total, percentage: total > 0 ? (completed / total) * 100 : 0 }
  }

  const handleDayClick = (date) => {
    if (!date) return
    
    // Toggle all habits for this day
    habits.forEach(habit => {
      onToggleCompletion(date, habit.id)
    })
  }

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button 
          className="btn-nav"
          onClick={() => onNavigateMonth(-1)}
          aria-label="Previous month"
        >
          ←
        </button>
        <h2>{monthName}</h2>
        <button 
          className="btn-nav"
          onClick={() => onNavigateMonth(1)}
          aria-label="Next month"
        >
          →
        </button>
      </div>

      <div className="calendar-grid">
        {weekDays.map(day => (
          <div key={day} className="calendar-weekday">
            {day}
          </div>
        ))}
        
        {calendarDays.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} className="calendar-day empty" />
          }

          const status = getCompletionStatus(date)
          const today = isToday(date)
          const dateKey = formatDate(date)

          return (
            <div
              key={dateKey}
              className={`calendar-day ${today ? 'today' : ''}`}
            >
              <div className="day-number">{date.getDate()}</div>
              <div className="day-habits">
                {habits.map(habit => {
                  const isCompleted = completions[dateKey]?.[habit.id]
                  return (
                    <button
                      key={habit.id}
                      className={`habit-checkbox ${isCompleted ? 'completed' : ''}`}
                      style={{
                        backgroundColor: isCompleted ? habit.color : 'transparent',
                        borderColor: habit.color
                      }}
                      onClick={() => onToggleCompletion(date, habit.id)}
                      title={habit.name}
                    >
                      {isCompleted && '✓'}
                    </button>
                  )
                })}
              </div>
              {status.completed > 0 && (
                <div className="completion-badge">
                  {status.completed}/{status.total}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="calendar-legend">
        <h3>Your Habits:</h3>
        <div className="legend-items">
          {habits.map(habit => (
            <div key={habit.id} className="legend-item">
              <span 
                className="legend-color" 
                style={{ backgroundColor: habit.color }}
              />
              <span>{habit.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Calendar

