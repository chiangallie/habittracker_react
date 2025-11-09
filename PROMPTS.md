# Prompts Used in Development

This document contains all the prompts used to build the Habit Tracker application, as required by the assessment.

## Initial Setup Prompt

```
Create a habit tracking web application using React + Vite with the following requirements:

1. Calendar View: Display a monthly calendar grid where users can see all days
2. Habit Management: Allow users to create, edit, and delete habits with colors
3. Completion Tracking: Enable marking habits as complete on specific days
4. Statistics: Calculate and display streaks and monthly consistency percentages
5. Data Persistence: Save all data to browser localStorage
6. Responsive Design: Mobile-friendly interface

Technical specifications:
- Use React 18+ with functional components and hooks
- Implement date utilities for calendar calculations
- Create modular, reusable components
- Use CSS custom properties for theming
- Handle edge cases (month navigation, streak calculations, empty states)

Project structure:
- src/
  - components/ (Calendar, HabitManager, Statistics)
  - utils/ (dateUtils, storage)
  - App.jsx (main application logic)
  - main.jsx (React entry point)
```

## Component-Specific Prompts

### Calendar Component Prompt

```
Create a Calendar component (src/components/Calendar.jsx) that:

Features:
- Displays current month with proper day alignment (starting day of week)
- Shows habit completion checkboxes for each day
- Uses color-coding from habit definitions
- Includes month navigation buttons (previous/next)
- Highlights today's date with distinct styling
- Shows completion count badges (completed/total habits)
- Handles clicks to toggle individual habit completions

Technical requirements:
- Accept props: currentDate, habits, completions, onToggleCompletion, onNavigateMonth
- Use getCalendarDays utility to build day grid
- Display weekday headers (Sun-Sat)
- Render empty cells for days before month starts
- Show legend at bottom mapping colors to habit names
- Responsive: adjust for mobile screens

Edge cases:
- Handle empty habits array
- Support months with different day counts (28-31 days)
- Properly align first day of month with weekday
```

### HabitManager Component Prompt

```
Build a habit management interface (src/components/HabitManager.jsx) with:

Features:
- Toggle button to show/hide management panel
- Form to add new habits with fields:
  * Name (required, max 50 chars)
  * Description (optional, max 200 chars)
  * Color picker with 12 preset colors
  * Frequency (daily - for future expansion)
- List of existing habits with:
  * Visual color indicator
  * Name and description display
  * Edit button (pencil icon)
  * Delete button (trash icon) with confirmation
- Form reuse for editing (populate with existing values)

Technical requirements:
- Accept props: habits, onAdd, onEdit, onDelete
- Use controlled form inputs with useState
- Reset form after submit
- Validate required fields before submission
- Generate unique IDs using Date.now()

UX considerations:
- Empty state message when no habits exist
- Clear visual hierarchy
- Smooth transitions between states
- Mobile-responsive layout
```

### Statistics Component Prompt

```
Implement statistics component (src/components/Statistics.jsx) that:

Displays:
1. Overall Statistics (3 cards):
   - Average streak across all habits
   - Average monthly consistency percentage
   - Total number of active habits

2. Individual Habit Statistics:
   - Per-habit breakdown with:
     * Habit name and color indicator
     * Current streak (consecutive days)
     * Monthly consistency percentage
     * Visual progress bar

Calculations:
- Streak: Count consecutive completed days from today backwards
  * If today completed: start from today
  * If today not completed: start from yesterday
  * Continue until first incomplete day

- Monthly Consistency: (completed days / eligible days) × 100
  * Only count days up to today (not future days)
  * Round to nearest integer

Technical requirements:
- Accept props: habits, completions, currentDate
- Use calculateStreak and calculateMonthlyConsistency utilities
- Display icons using emoji for visual appeal
- Color progress bars using habit colors
- Handle edge cases: no habits, no completions, zero-division
```

### Utilities Prompts

```
Date Utilities (src/utils/dateUtils.js):

Implement the following functions:

1. getDaysInMonth(date): Return number of days in given month
2. getFirstDayOfMonth(date): Return day of week (0-6) for month's first day
3. formatDate(date): Convert Date to ISO string (YYYY-MM-DD)
4. isSameDay(date1, date2): Compare if two dates are same day
5. isToday(date): Check if date is today
6. getMonthName(date): Return formatted month name and year
7. getCalendarDays(date): Return array of dates for calendar grid
   - Include null for empty cells before month starts
   - Include all days of month as Date objects

8. calculateStreak(completions, habitId):
   - Count consecutive completed days backwards from today
   - Smart start: use today if completed, else yesterday
   - Return integer streak count

9. calculateMonthlyConsistency(completions, habitId, date):
   - Calculate percentage of completed eligible days
   - Only count days from month start to today
   - Return integer percentage (0-100)

Handle edge cases:
- Month boundaries (28-31 days)
- Year transitions
- Leap years
- Empty completion data
```

```
Storage Utilities (src/utils/storage.js):

Implement localStorage abstraction:

1. loadFromLocalStorage():
   - Read from localStorage key: 'habit-tracker-data'
   - Parse JSON safely with try-catch
   - Return null if not found or error
   - Log errors to console

2. saveToLocalStorage(data):
   - Stringify data object
   - Save to localStorage key: 'habit-tracker-data'
   - Handle quota exceeded errors
   - Log errors to console

Data structure:
{
  habits: [...],
  completions: {...}
}
```

### Styling Prompts

```
Create comprehensive CSS with modern design:

Design System:
- Color palette:
  * Primary: #6366f1 (indigo)
  * Secondary: #8b5cf6 (purple)
  * Background: #f8fafc (light gray)
  * Surface: #ffffff (white)
  * Text: #1e293b (dark slate)
- Typography: System font stack
- Shadows: Subtle elevation layers
- Border radius: 8-12px for modern look
- Transitions: 0.2s ease for interactions

Components to style:
1. App (src/App.css):
   - Header with gradient background
   - Main content container (max-width 1200px)
   - Button styles (primary, secondary)
   - Empty state
   - Footer

2. Calendar (src/components/Calendar.css):
   - 7-column grid for weekdays
   - Responsive day cells (aspect-ratio 1:1)
   - Hover effects
   - Today highlight
   - Checkbox styling with color borders
   - Legend section

3. HabitManager (src/components/HabitManager.css):
   - Form layout with proper spacing
   - Color picker grid
   - Habit card list
   - Icon buttons
   - Form validation styles

4. Statistics (src/components/Statistics.css):
   - Stat card grid (3 columns, responsive)
   - Gradient backgrounds for highlighted cards
   - Progress bars with habit colors
   - Individual stat cards

Responsive breakpoints:
- Desktop: default (full features)
- Tablet: 768px (adjusted spacing)
- Mobile: 480px (stacked layout, compact)

Accessibility:
- Focus indicators
- High contrast
- Touch-friendly tap targets (44px minimum)
```

## Refinement Prompts

### Performance Optimization

```
Optimize React application performance:

1. Memoization:
   - Consider React.memo for Statistics component (heavy calculations)
   - useMemo for expensive date calculations
   - useCallback for event handlers passed to children

2. State Management:
   - Batch localStorage updates using useEffect
   - Avoid unnecessary re-renders
   - Lift state only where needed

3. Build Optimization:
   - Ensure Vite tree-shaking is effective
   - Check bundle size (should be under 200KB)
   - Lazy load components if needed
```

### Error Handling

```
Add robust error handling:

1. LocalStorage errors:
   - Quota exceeded
   - Browser privacy mode
   - JSON parse errors

2. User input validation:
   - Required fields
   - Max length enforcement
   - Prevent empty submissions

3. Edge cases:
   - No habits defined
   - No completions data
   - Invalid dates
   - Month navigation edge cases

4. User feedback:
   - Confirmation dialogs for destructive actions
   - Success messages for habit creation
   - Error messages for failures
```

### Accessibility Improvements

```
Enhance accessibility:

1. Semantic HTML:
   - Use proper heading hierarchy (h1, h2, h3)
   - Button vs div for interactive elements
   - Form labels with htmlFor

2. ARIA attributes:
   - aria-label for icon buttons
   - aria-describedby for form fields
   - role attributes where needed

3. Keyboard navigation:
   - Tab order makes sense
   - Enter to submit forms
   - Escape to close modals
   - Arrow keys for calendar navigation (future)

4. Screen reader support:
   - Descriptive button text
   - Status messages
   - Loading states announcements
```

## Documentation Prompts

### README Creation

```
Create comprehensive README.md with sections:

1. Project Choice: State which VET project (#3) and why chosen
2. Justification of Tools: Explain each technology choice with reasoning
3. High-Level Approach: Describe architecture and development strategy
4. Final Prompts: Include all prompts used (can reference separate file)
5. Instructions: Step-by-step setup and usage guide
6. Challenges & Iterations: Document problems faced and solutions

Include:
- Badges for technologies
- Feature list with checkboxes
- Code examples for complex logic
- Screenshots (optional but helpful)
- Deployment instructions
- Data structure documentation
- Contributing guidelines
- License information

Tone: Professional but friendly, suitable for technical assessment
```

### Deployment Documentation

```
Create DEPLOYMENT.md with:

Platform-specific instructions for:
1. Vercel (recommended)
2. Netlify
3. GitHub Pages
4. Cloudflare Pages
5. Firebase Hosting

For each platform include:
- Step-by-step deployment instructions
- Configuration files needed
- CLI commands
- Custom domain setup
- Troubleshooting common issues

Add:
- Post-deployment checklist
- Performance optimization tips
- Cost comparison (all should be free tier)
- Monitoring options
```

## Iteration Examples

### Streak Calculation Refinement

**Version 1 (Initial):**
```javascript
// Problem: Always counted from today, even if not completed
let streak = 0
let checkDate = new Date()
while (completions[formatDate(checkDate)]?.[habitId]) {
  streak++
  checkDate.setDate(checkDate.getDate() - 1)
}
```

**Version 2 (Improved):**
```javascript
// Solution: Smart start date
const today = new Date()
const todayKey = formatDate(today)
let checkDate = new Date(today)

// Start from yesterday if today not completed
if (!completions[todayKey]?.[habitId]) {
  checkDate.setDate(checkDate.getDate() - 1)
}

let streak = 0
while (completions[formatDate(checkDate)]?.[habitId]) {
  streak++
  checkDate.setDate(checkDate.getDate() - 1)
}
```

### Calendar Alignment Fix

**Version 1 (Bug):**
```javascript
// Problem: First day not aligned with weekday header
const days = []
for (let day = 1; day <= daysInMonth; day++) {
  days.push(new Date(year, month, day))
}
```

**Version 2 (Fixed):**
```javascript
// Solution: Add empty cells before first day
const days = []
const firstDay = getFirstDayOfMonth(date) // 0-6

// Empty cells for alignment
for (let i = 0; i < firstDay; i++) {
  days.push(null)
}

// Actual days
for (let day = 1; day <= daysInMonth; day++) {
  days.push(new Date(year, month, day))
}
```

## Summary

These prompts demonstrate a systematic approach to building the Habit Tracker:

1. **Top-Down Design**: Started with high-level architecture, then detailed components
2. **Iterative Refinement**: Identified issues and improved logic through testing
3. **Separation of Concerns**: Distinct prompts for business logic, UI, and styling
4. **Edge Case Handling**: Explicitly addressed error conditions and unusual scenarios
5. **Documentation Focus**: Created comprehensive guides for users and developers

The chain-of-prompts approach allowed for:
- Focused implementation of each feature
- Easy debugging and refinement
- Clear documentation of decisions
- Maintainable, well-organized code

