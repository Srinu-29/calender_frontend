# Calendar Web Application

A modern, user-friendly calendar application built with React, Tailwind CSS, and Day.js. This application provides a Google Calendar-like interface with event management and conflict detection.

## Features

### Core Functionality
- **Monthly Grid View**: Display current month with a clean grid layout
- **Month Navigation**: Navigate between months using previous/next buttons
- **Today Highlight**: Current date is visually highlighted with a blue ring
- **Event Display**: Events are loaded from a static JSON file and displayed on their respective dates
- **Event Details**: Click on any event to view detailed information in a modal
- **Conflict Detection**: Overlapping events are automatically detected and marked with a warning icon

### User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Color-Coded Events**: Each event has its own color for easy identification
- **Hover Effects**: Interactive hover states for better user feedback
- **Smooth Transitions**: Polished animations and transitions throughout
- **Accessibility**: Proper ARIA labels and keyboard navigation support

## Tech Stack

- **React 18.2**: Modern React with hooks
- **Tailwind CSS 3.4**: Utility-first CSS framework for styling
- **Day.js 1.11**: Lightweight date manipulation library
- **Vite 5.0**: Fast build tool and development server

## Project Structure

```
calendar-app/
├── src/
│   ├── components/
│   │   ├── CalendarHeader.jsx    # Month/year display and navigation
│   │   ├── CalendarGrid.jsx      # Calendar grid container
│   │   ├── CalendarDay.jsx       # Individual day cell
│   │   ├── EventCard.jsx         # Event display card
│   │   └── EventModal.jsx        # Event details modal
│   ├── data/
│   │   └── events.json           # Static events data
│   ├── utils/
│   │   └── dateUtils.js          # Date manipulation utilities
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Global styles and Tailwind imports
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## Event Data Format

Events are stored in `src/data/events.json` with the following structure:

```json
{
  "id": 1,
  "title": "Event Title",
  "date": "YYYY-MM-DD",
  "startTime": "HH:MM",
  "endTime": "HH:MM",
  "color": "#hexcolor"
}
```

## Key Features Explained

### Overlap Detection
The application automatically detects when multiple events on the same day have overlapping time slots. Overlapping events are:
- Marked with an amber warning icon
- Highlighted with a golden ring around the event card
- Tooltip shows "Overlapping events detected" on hover

### Current Date Highlighting
The current date is highlighted with:
- Blue background for the date number
- Blue ring around the entire day cell
- Stands out clearly in the calendar grid

### Event Modal
Clicking any event opens a detailed modal showing:
- Event title with color indicator
- Full date (e.g., "Thursday, December 18, 2025")
- Time range in 12-hour format
- Event ID for reference

## Design Decisions

1. **Component Architecture**: Modular components for easy maintenance and reusability
2. **Utility Functions**: Separated date logic into utility functions for cleaner code
3. **Tailwind CSS**: Used for rapid development and consistent styling
4. **Day.js**: Lightweight alternative to Moment.js for date operations
5. **Color Coding**: Visual distinction between events using custom colors
6. **Responsive Grid**: CSS Grid for flexible, responsive layout

## Future Enhancements

- Add event creation/editing functionality
- Implement drag-and-drop for event rescheduling
- Add week and day views
- Integrate with backend API
- Add event categories and filtering
- Implement recurring events
- Add search functionality

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
