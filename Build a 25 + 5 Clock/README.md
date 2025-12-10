# 25 + 5 Clock

A React-based implementation of the classic 25-minute work session with 5-minute break timer.

## Features

- **Session Management**: Set custom session and break lengths (1-60 minutes)
- **Visual Timer**: Clear mm:ss format countdown display
- **Auto Switching**: Automatically switches between sessions and breaks
- **Audio Alerts**: Plays a sound when time is up
- **Responsive Design**: Works on desktop and mobile devices
- **FreeCodeCamp Compliant**: Meets all 28 user story requirements

## User Stories Fulfilled

✅ All 28 FreeCodeCamp user stories implemented:
- Break and session length controls (increment/decrement)
- Timer display in mm:ss format
- Start/Pause/Reset functionality
- Automatic session/break switching
- Audio alerts when timer reaches zero
- Proper reset functionality
- Constraints on length values (1-60 minutes)

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd "Build a 25 + 5 Clock"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Building for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Usage

1. **Set Session Length**: Use the Session Length controls to set your desired work session duration (1-60 minutes)
2. **Set Break Length**: Use the Break Length controls to set your desired break duration (1-60 minutes)
3. **Start Timer**: Click the "Start" button to begin the session
4. **Pause/Resume**: Click "Pause" to pause the timer, "Start" again to resume
5. **Reset**: Click "Reset" to return to default settings (25 min session, 5 min break)

## Project Structure

```
Build a 25 + 5 Clock/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main application component
│   ├── App.css         # Application styles
│   ├── index.js        # Entry point
│   └── index.css       # Global styles
├── package.json        # Project dependencies and scripts
└── README.md          # This file
```

## Technologies Used

- **React 18**: Frontend framework
- **CSS3**: Styling and responsive design
- **HTML5 Audio**: Sound notifications
- **React Hooks**: State management (useState, useEffect, useRef)

## Design Features

- Clean, modern interface with gradient background
- Responsive design that works on all screen sizes
- Smooth animations and hover effects
- Clear visual feedback for all interactions
- Professional color scheme

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
