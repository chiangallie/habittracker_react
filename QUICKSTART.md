# Quick Start Guide

Get your Habit Tracker running in 2 minutes! ⚡

## Prerequisites

- Node.js (v16+) - [Download](https://nodejs.org/)
- A modern browser (Chrome, Firefox, Safari, Edge)

## Installation

```bash
# 1. Navigate to project directory
cd "Habit Tracker"

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The app will open at `http://localhost:5173` 🎉

## First Use

### Step 1: Create Your First Habit
1. Click **"Manage Habits"** button
2. Click **"+ Add New Habit"**
3. Enter habit name (e.g., "Morning Exercise")
4. Choose a color
5. Click **"Create Habit"**

### Step 2: Mark Completions
1. Find today's date in the calendar (highlighted)
2. Click the checkbox for your habit
3. See the checkmark appear ✓

### Step 3: Build Your Streak
1. Mark habits complete each day
2. Watch your streak counter grow 🔥
3. Check consistency percentage 📊

## Daily Workflow

```
Morning: Open tracker → Mark yesterday's habits if missed
During day: Complete your habits
Evening: Mark today's habits as done → See progress
```

## Key Features At a Glance

| Feature | How to Use |
|---------|------------|
| **Add Habit** | Manage Habits → Add New Habit |
| **Mark Complete** | Click checkbox on calendar day |
| **View Streak** | Scroll to Statistics section |
| **Change Month** | Click ← → arrows on calendar |
| **Edit Habit** | Manage Habits → Click ✏️ icon |
| **Delete Habit** | Manage Habits → Click 🗑️ icon |

## Keyboard Shortcuts

Currently manual clicking. Future updates may include:
- `N` - New habit
- `M` - Manage habits
- `←/→` - Navigate months
- `Space` - Mark today complete

## Data Storage

Your data is stored **locally in your browser**:
- No account needed ✅
- No internet required ✅
- No data sent anywhere ✅
- Private and secure 🔒

**Note:** Clearing browser data will delete your habits. Export feature coming soon!

## Mobile Use

Works great on phones:
1. Open browser to `http://localhost:5173` (on dev server)
2. Or deploy to Vercel/Netlify for public access
3. Add to home screen for app-like experience

## Production Build

Deploy your tracker:

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting options.

## Troubleshooting

**Problem:** Port 5173 already in use  
**Solution:** Kill process or change port in `vite.config.js`

**Problem:** Blank screen  
**Solution:** Check browser console (F12) for errors

**Problem:** Changes not saving  
**Solution:** Check if localStorage is enabled (not in incognito mode)

**Problem:** npm install fails  
**Solution:** Delete `node_modules` and `package-lock.json`, try again

## Next Steps

1. ✅ Create 3-5 habits you want to track
2. ✅ Mark completions for a week
3. ✅ Check your statistics
4. ✅ Deploy to share with friends
5. ✅ Build consistency over time!

## Getting Help

- Read full documentation: [README.md](README.md)
- Check deployment guide: [DEPLOYMENT.md](DEPLOYMENT.md)
- Review prompts used: [PROMPTS.md](PROMPTS.md)

## Tips for Success

🎯 **Start Small:** Begin with 2-3 habits, add more later  
📅 **Be Consistent:** Mark habits at the same time daily  
📊 **Review Weekly:** Check statistics to stay motivated  
🔥 **Streak Focus:** Try to maintain at least one long streak  
💪 **Habit Stack:** Group related habits together  

---

**Ready to build better habits? Start now!** 🚀

```bash
npm run dev
```

