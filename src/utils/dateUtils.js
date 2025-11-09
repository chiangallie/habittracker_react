export const getDaysInMonth = (date) => {
  const year = date.getFullYear()
  const month = date.getMonth()
  return new Date(year, month + 1, 0).getDate()
}

export const getFirstDayOfMonth = (date) => {
  const year = date.getFullYear()
  const month = date.getMonth()
  return new Date(year, month, 1).getDay()
}

export const formatDate = (date) => {
  return date.toISOString().split('T')[0]
}

export const isSameDay = (date1, date2) => {
  return formatDate(date1) === formatDate(date2)
}

export const isToday = (date) => {
  return isSameDay(date, new Date())
}

export const getMonthName = (date) => {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

export const getCalendarDays = (date) => {
  const daysInMonth = getDaysInMonth(date)
  const firstDay = getFirstDayOfMonth(date)
  const year = date.getFullYear()
  const month = date.getMonth()
  
  const days = []
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }
  
  // Add all days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(new Date(year, month, day))
  }
  
  return days
}

export const calculateStreak = (completions, habitId) => {
  if (!completions || Object.keys(completions).length === 0) {
    return 0
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  let streak = 0
  let checkDate = new Date(today)
  
  // Check if today is completed, if not, start from yesterday
  const todayKey = formatDate(today)
  if (!completions[todayKey]?.[habitId]) {
    checkDate.setDate(checkDate.getDate() - 1)
  }
  
  // Count consecutive days backwards
  while (true) {
    const dateKey = formatDate(checkDate)
    if (completions[dateKey]?.[habitId]) {
      streak++
      checkDate.setDate(checkDate.getDate() - 1)
    } else {
      break
    }
  }
  
  return streak
}

export const calculateMonthlyConsistency = (completions, habitId, date) => {
  const year = date.getFullYear()
  const month = date.getMonth()
  const daysInMonth = getDaysInMonth(date)
  const today = new Date()
  
  let completedDays = 0
  let eligibleDays = 0
  
  for (let day = 1; day <= daysInMonth; day++) {
    const checkDate = new Date(year, month, day)
    
    // Only count days up to today
    if (checkDate > today) break
    
    eligibleDays++
    const dateKey = formatDate(checkDate)
    
    if (completions[dateKey]?.[habitId]) {
      completedDays++
    }
  }
  
  return eligibleDays > 0 ? Math.round((completedDays / eligibleDays) * 100) : 0
}

