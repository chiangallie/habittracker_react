# Habit Tracker with Calendar View

A motivational personal development tool that helps users establish and maintain habits through a visual calendar interface and insightful statistics.

![Habit Tracker](https://img.shields.io/badge/React-18.3.1-blue)
![Vite](https://img.shields.io/badge/Vite-5.3.1-646CFF)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Project Choice

**Project #3: The Habit Tracker with Calendar View**

I chose this project because it provides a clear, practical application that addresses a real user need: building and maintaining habits. The combination of visual tracking (calendar) and quantitative feedback (statistics) creates a powerful motivational tool that can genuinely help users improve their daily routines.

## 🛠️ Justification of Tools

### React 18.3.1
**Why:** React provides a component-based architecture perfect for this application's modular structure (Calendar, HabitManager, Statistics). Its virtual DOM ensures efficient re-rendering when habit completions are toggled, and React Hooks (`useState`, `useEffect`) offer elegant state management and side effects handling for localStorage synchronization.

### Vite 5.3.1
**Why:** Vite offers lightning-fast development server startup and hot module replacement (HMR), significantly improving the development experience. Its optimized build process generates smaller bundle sizes compared to traditional bundlers, resulting in faster load times for end users.

### Vanilla CSS (No Framework)
**Why:** The application has a straightforward UI with custom styling requirements. Using vanilla CSS provides full control over the design without the overhead of a CSS framework. CSS custom properties (variables) enable consistent theming and easy maintenance.

### Browser LocalStorage API
**Why:** The assessment specifies client-side data persistence. LocalStorage is the ideal solution: it's native to browsers (no external dependencies), provides synchronous API for simple data operations, persists data between sessions, and has sufficient capacity (5-10MB) for habit tracking data.

### Claude Sonnet 4 (AI Assistant)
**Why:** Used Claude Sonnet 4 for code generation due to its strong reasoning capabilities for architectural decisions, excellent code quality with proper error handling, comprehensive documentation generation, and ability to implement complex features (streak calculation, date utilities) with edge case handling.

## 📋 High-Level Approach

### Architecture Strategy
I structured the application using a component-based architecture with clear separation of concerns:

1. **State Management Layer** (`App.jsx`)
   - Centralized state for habits and completions
   - LocalStorage integration with useEffect hooks
   - State lifting pattern for child components

2. **Business Logic Layer** (`utils/`)
   - `dateUtils.js`: Pure functions for date calculations, streak counting, consistency metrics
   - `storage.js`: LocalStorage abstraction with error handling

3. **Presentation Layer** (`components/`)
   - `Calendar`: Visual representation and interaction
   - `HabitManager`: CRUD operations for habits
   - `Statistics`: Data visualization and insights

### Development Workflow
1. **Foundation First**: Set up project structure, install dependencies, configure Vite
2. **Data Layer**: Implemented utility functions for date handling and storage
3. **Core Features**: Built components iteratively (Calendar → HabitManager → Statistics)
4. **Styling**: Applied responsive CSS with mobile-first approach
5. **Polish**: Added animations, transitions, accessibility features

### Prompt Engineering Strategy
I used a **chain-of-prompts approach** rather than a single massive prompt:
- Initial prompt: Project requirements and architecture decisions
- Feature prompts: Specific implementations (calendar grid, statistics calculations)
- Refinement prompts: Edge cases, responsive design, UX improvements

This iterative approach allowed for:
- Better error detection and correction
- More thoughtful implementation of complex features
- Flexibility to adjust approach based on intermediate results

## 📝 Final Prompts

### Initial Setup Prompt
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
```

### Component Implementation Prompts

**Calendar Component:**
```
Create a Calendar component that:
- Displays current month with proper day alignment
- Shows habit completion checkboxes for each day
- Uses color-coding from habit definitions
- Includes month navigation (previous/next)
- Highlights today's date
- Shows completion count badges (X/Total)
- Handles clicks to toggle habit completions
```

**Statistics Component:**
```
Implement statistics calculations with:
- Current streak: Count consecutive days from today/yesterday backward
- Monthly consistency: Percentage of completed days in current month
- Per-habit statistics with visual progress bars
- Overall averages across all habits
- Handle edge cases: no data, partial months, habit created mid-month
```

**HabitManager Component:**
```
Build a habit management interface with:
- Form to add new habits (name, description, color picker)
- List of existing habits with edit/delete actions
- Color selection from preset palette (12 colors)
- Form validation (required name, max lengths)
- Confirmation dialog for deletions
- Toggle visibility for cleaner UI
```

### Refinement Prompts
```
Add responsive design with breakpoints:
- Desktop: Full-featured layout with spacious grid
- Tablet: Adjusted spacing and font sizes  
- Mobile: Compact calendar, stacked statistics, simplified forms

Improve UX with:
- Smooth transitions and hover effects
- Loading states and error handling
- Empty states with helpful messaging
- Accessibility (ARIA labels, keyboard navigation)
```

## 🚀 Instructions to Run

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Habit Tracker"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```
   Production files will be in the `dist/` directory

5. **Preview production build**
   ```bash
   npm run preview
   ```

### Usage Guide

1. **Add Your First Habit**
   - Click "Manage Habits" button
   - Click "+ Add New Habit"
   - Enter habit name (e.g., "Morning Exercise")
   - Optionally add description
   - Choose a color
   - Click "Create Habit"

2. **Track Daily Progress**
   - Navigate months using ← → arrows
   - Click checkboxes in calendar to mark habits complete
   - Completed habits show checkmark in their color
   - Today's date is highlighted

3. **View Statistics**
   - Current streak counts consecutive completion days
   - Monthly consistency shows percentage for current month
   - Progress bars visualize each habit's performance
   - Overall averages displayed in highlighted cards

4. **Manage Habits**
   - Edit: Click ✏️ icon to modify habit
   - Delete: Click 🗑️ icon (confirms before deletion)
   - All data persists in browser localStorage

## 🎨 Features

### Core Features
- ✅ **Calendar Interface**: Monthly grid view with day-by-day tracking
- ✅ **Habit Management**: Full CRUD operations (Create, Read, Update, Delete)
- ✅ **Visual Tracking**: Color-coded checkboxes for easy identification
- ✅ **Statistics**: Real-time streak and consistency calculations
- ✅ **Data Persistence**: Automatic save to localStorage
- ✅ **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### Advanced Features
- 🎯 **Smart Streak Calculation**: Includes today if completed, otherwise starts from yesterday
- 📊 **Monthly Consistency**: Percentage of completed days (only counts days up to today)
- 🎨 **Color Customization**: 12 preset colors for habit differentiation
- 🗓️ **Month Navigation**: Browse past and future months
- 💾 **Auto-Save**: Changes saved immediately to localStorage
- 📱 **Mobile-Optimized**: Touch-friendly interface with compact layouts
- ♿ **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

## 🧪 Challenges & Iterations

### Challenge 1: Streak Calculation Logic
**Problem:** Initial implementation counted streaks incorrectly when today wasn't completed.

**Solution:** Modified `calculateStreak()` to check if today is completed. If yes, start counting from today; if no, start from yesterday. This ensures users see their actual streak even if they haven't completed today's habits yet.

```javascript
// Before: Always started from today (incorrect if today incomplete)
let checkDate = new Date(today)

// After: Smart start date
const todayKey = formatDate(today)
if (!completions[todayKey]?.[habitId]) {
  checkDate.setDate(checkDate.getDate() - 1)
}
```

### Challenge 2: Calendar Grid Alignment
**Problem:** First day of month wasn't aligning correctly with weekday headers.

**Solution:** Calculated `getFirstDayOfMonth()` (0-6 for Sun-Sat) and added empty cells before the first day to properly align the calendar grid with weekday headers.

### Challenge 3: LocalStorage Synchronization
**Problem:** Multiple state updates caused excessive localStorage writes and potential race conditions.

**Solution:** Used `useEffect` with `[habits, completions]` dependencies to batch updates. This ensures localStorage writes only when state actually changes, not on every render.

### Challenge 4: Monthly Consistency Accuracy
**Problem:** Consistency percentage included future days in the month, inflating failure rate.

**Iteration 1:** Calculated using all days in month
```javascript
// Incorrect: 3 completed out of 30 days = 10% (even on day 3)
completedDays / daysInMonth
```

**Iteration 2:** Only count days up to today
```javascript
// Correct: 3 completed out of 3 eligible days = 100%
if (checkDate > today) break
completedDays / eligibleDays
```

### Challenge 5: Responsive Calendar Grid
**Problem:** Calendar cells too small on mobile devices, making checkboxes hard to tap.

**Solution:** Implemented CSS media queries with:
- Reduced checkbox size but increased touch target
- Adjusted grid gap and padding
- Breakpoints at 768px (tablet) and 480px (mobile)
- Maintained aspect ratio with `aspect-ratio: 1`

### Challenge 6: Empty States and User Onboarding
**Problem:** New users saw blank interface with no guidance.

**Solution:** Added empty state component with welcoming message and clear call-to-action directing users to "Manage Habits" button. This improved first-time user experience significantly.

### Challenge 7: Habit Deletion Data Cleanup
**Problem:** Deleting habits left orphaned completion data in localStorage, causing memory bloat.

**Solution:** Enhanced `deleteHabit()` to clean up completions:
```javascript
Object.keys(newCompletions).forEach(date => {
  if (newCompletions[date][id]) {
    delete newCompletions[date][id]
  }
  // Remove empty date objects
  if (Object.keys(newCompletions[date]).length === 0) {
    delete newCompletions[date]
  }
})
```

## 🌐 Deployment

### Recommended Platforms

**Vercel (Recommended)**
```bash
npm install -g vercel
vercel
```
- Zero-config deployment for Vite projects
- Automatic HTTPS and CDN
- Free tier sufficient for personal use

**Netlify**
```bash
npm install -g netlify-cli
netlify deploy --prod
```
- Build command: `npm run build`
- Publish directory: `dist`

**GitHub Pages**
Add to `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/habit-tracker/', // Your repo name
})
```
Then run: `npm run build && npx gh-pages -d dist`

### Environment Configuration
No environment variables required. All data stored client-side.

## 📊 Data Structure

### Habits Array
```javascript
[
  {
    id: "1699123456789",
    name: "Morning Exercise",
    description: "30 minutes of cardio",
    color: "#FF6B6B",
    frequency: "daily",
    createdAt: "2024-11-08T10:30:00.000Z"
  }
]
```

### Completions Object
```javascript
{
  "2024-11-08": {
    "1699123456789": true,
    "1699123456790": false
  },
  "2024-11-07": {
    "1699123456789": true
  }
}
```

## 🔒 Privacy & Data Security

- **100% Client-Side**: No data sent to external servers
- **LocalStorage Only**: Data never leaves your browser
- **No Tracking**: No analytics or third-party scripts
- **Export/Import**: (Future feature) Allow users to backup their data

## 🤝 Contributing

This project was created as part of the VET Interview Assessment. While it's primarily for evaluation purposes, suggestions and feedback are welcome.

## 📄 License

MIT License - Feel free to use this code for your own projects.

## 🙏 Acknowledgments

- Built with React and Vite
- Icons: Emoji (native)
- AI Assistant: Claude Sonnet 4 by Anthropic
- Assessment provided by VET (Venture Engineering Team)

---

**Built with ❤️ for personal development and habit formation**

