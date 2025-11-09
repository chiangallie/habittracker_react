import { calculateStreak, calculateMonthlyConsistency } from '../utils/dateUtils'
import './Statistics.css'

const Statistics = ({ habits, completions, currentDate }) => {
  const getHabitStats = (habit) => {
    const streak = calculateStreak(completions, habit.id)
    const consistency = calculateMonthlyConsistency(completions, habit.id, currentDate)
    
    return { streak, consistency }
  }

  const getTotalStats = () => {
    let totalStreak = 0
    let totalConsistency = 0
    
    habits.forEach(habit => {
      const stats = getHabitStats(habit)
      totalStreak += stats.streak
      totalConsistency += stats.consistency
    })
    
    return {
      avgStreak: habits.length > 0 ? Math.round(totalStreak / habits.length) : 0,
      avgConsistency: habits.length > 0 ? Math.round(totalConsistency / habits.length) : 0
    }
  }

  const totalStats = getTotalStats()

  return (
    <div className="statistics-container">
      <h2>📊 Your Progress</h2>
      
      <div className="stats-summary">
        <div className="stat-card highlight">
          <div className="stat-icon">🔥</div>
          <div className="stat-content">
            <div className="stat-value">{totalStats.avgStreak}</div>
            <div className="stat-label">Average Streak (days)</div>
          </div>
        </div>
        
        <div className="stat-card highlight">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <div className="stat-value">{totalStats.avgConsistency}%</div>
            <div className="stat-label">Monthly Consistency</div>
          </div>
        </div>
        
        <div className="stat-card highlight">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <div className="stat-value">{habits.length}</div>
            <div className="stat-label">Active Habits</div>
          </div>
        </div>
      </div>

      {habits.length > 0 && (
        <div className="habits-stats">
          <h3>Individual Habit Stats</h3>
          {habits.map(habit => {
            const stats = getHabitStats(habit)
            return (
              <div key={habit.id} className="habit-stat-card">
                <div className="habit-stat-header">
                  <span 
                    className="habit-stat-color" 
                    style={{ backgroundColor: habit.color }}
                  />
                  <span className="habit-stat-name">{habit.name}</span>
                </div>
                <div className="habit-stat-details">
                  <div className="stat-item">
                    <span className="stat-item-icon">🔥</span>
                    <span className="stat-item-value">{stats.streak}</span>
                    <span className="stat-item-label">day streak</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-item-icon">📊</span>
                    <span className="stat-item-value">{stats.consistency}%</span>
                    <span className="stat-item-label">this month</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ 
                      width: `${stats.consistency}%`,
                      backgroundColor: habit.color 
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Statistics

