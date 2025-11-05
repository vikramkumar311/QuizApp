# Quiz App Power-Ups

A comprehensive quiz application with advanced features including random question ordering, per-question timers, high score persistence, and keyboard controls.

## Features

### 1. Random Order (Mandatory)
- Questions are shuffled using Fisher-Yates algorithm on each quiz start
- Ensures different question order every time
- Located in `src/utils/shuffle.js`

### 2. Per-Question Timer (Mandatory)
- 10-second countdown timer for each question
- Visual timer display with warning animation when time is low
- Auto-advance to next question when timer reaches 0
- Timer management in `src/state/timer.js`

### 3. High-Score Persistence (Mandatory)
- Stores best score in localStorage
- Shows "New High Score!" badge when achieved
- Always displays current best score under final results
- High score logic in `src/state/highScore.js`

### 4. Keyboard Controls (Mandatory)
- Keys 1-5: Select corresponding answer for current question
- Key R: Restart quiz from results screen
- Both keyboard and mouse inputs work simultaneously
- Keyboard handler in `src/index.js`

## Project Structure

```
Assignment/
├── index.html              # Main HTML file
├── styles.css              # CSS styling
├── package.json            # Project configuration
├── README.md              # This documentation
└── src/
    ├── index.js           # Main application entry point
    ├── data/
    │   └── questions.js   # Quiz questions data
    ├── state/
    │   ├── quiz.js        # Quiz state management
    │   ├── timer.js       # Timer state management
    │   └── highScore.js   # High score persistence
    ├── ui/
    │   └── render.js      # UI rendering and DOM manipulation
    └── utils/
        └── shuffle.js     # Fisher-Yates shuffle algorithm
```

## Architecture

The application follows clean module boundaries:

- **No DOM manipulation outside `ui/`**: All DOM operations are contained in the UI module
- **No mutable state outside `state/`**: All state management is centralized in state modules
- **Helper functions in `utils/`**: Utility functions are properly separated
- **ES6+ Features**: Uses modern JavaScript with const/let, arrow functions, modules

## Running the Application

### Option 1: Simple HTTP Server
```bash
npm install
npm start
```

### Option 2: Live Server (with auto-reload)
```bash
npm install
npm run dev
```

### Option 3: Direct File Opening
Simply open `index.html` in a modern web browser that supports ES6 modules.

## How to Play

1. **Start**: The quiz automatically starts with 5 randomly selected questions
2. **Answer**: Click on answers or use keyboard keys 1-5
3. **Timer**: You have 10 seconds per question (timer shows in top-right)
4. **Results**: View your score and best score at the end
5. **Restart**: Click "Try Again" or press 'R' to start a new quiz

## Browser Compatibility

- Chrome 61+
- Firefox 60+
- Safari 10.1+
- Edge 16+

Requires ES6 module support.

## Technical Highlights

- **Modular Architecture**: Clean separation of concerns
- **ES6 Modules**: Native JavaScript modules without bundlers
- **Responsive Design**: Works on desktop and mobile devices
- **Accessibility**: Keyboard navigation support
- **Local Storage**: Persistent high score tracking
- **Modern CSS**: Flexbox layout with smooth animations

## Future Enhancements

- Question categories
- Difficulty levels
- Sound effects
- More question types (multiple choice, true/false)
- User profiles
- Online leaderboards
