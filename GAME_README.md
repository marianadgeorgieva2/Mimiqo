# 🎭 Bulgarian Charades Game

A fully functional Bulgarian charades/mimics game built with React, TypeScript, and Tailwind CSS.

## 🎮 Game Flow

### 1. Start Screen
- Select points needed to win (5, 10, or 15)
- Add teams (minimum 2 teams required)
- Teams get random Bulgarian names from a predefined list
- Remove teams by clicking the × button
- Click "НАЧАЛО" to start the game

### 2. Select Screen
- Current team's turn is displayed at the top
- Choose explanation mode:
  - **Мимики** (Mimics) - Explain with gestures
  - **Рисуване** (Drawing) - Explain by drawing
- Click the scoreboard icon to view current standings

### 3. Word Screen
- Displays a random word/phrase based on selected mode
- Different instructions for each mode
- Click "СТАРТ" to begin the timer

### 4. Timer Screen
- 120-second countdown timer
- Circular progress bar changes color:
  - Green (120-60 seconds)
  - Yellow (60-30 seconds)
  - Red (30-0 seconds)
- **Tap the circle** to pause/resume the timer
- **Hold "ВИЖ ДУМАТА"** to temporarily reveal the word
- Click "ПОЗНАХМЕ" when the team guesses correctly (awards 1 point)
- If time runs out, navigates to Timeout Screen

### 5. Timeout Screen
- Displays when time runs out
- No points awarded for the round
- Click "КЛАСИРАНЕ" to view scores

### 6. Scoring Screen
- Shows all teams sorted by score
- Progress bars show how close each team is to winning
- Use + and − buttons to manually adjust scores
- When a team reaches the target score:
  - Confetti celebration animation
  - "ПОБЕДИТЕЛ!" (Winner!) message
  - "НОВА ИГРА" button to restart
- During game:
  - "ПРОДЪЛЖИ" advances to next team's turn
  - From scoreboard button: "ОБРАТНО" returns to game

## 🎯 Game Features

- **Persistent State**: Team scores and game progress maintained throughout
- **Turn Rotation**: Automatically cycles through teams
- **Random Names**: 15 unique Bulgarian team names
- **Random Words**: Separate word lists for mimics (20 words) and drawing (20 words)
- **Winner Detection**: Automatically detects when a team reaches the target score
- **Responsive Design**: Mobile-first design optimized for 393px width
- **Visual Feedback**: Hover states, transitions, and animations
- **Confetti Effect**: Celebration when a team wins

## 🛠️ Technical Stack

- **React 18** with TypeScript
- **React Router** for navigation
- **Context API** for state management
- **Tailwind CSS v4** for styling
- **Canvas Confetti** for winner celebration
- **Custom Fonts**: Montserrat

## 🎨 Design System

- Primary Color: `#32B8A5` (Teal)
- Warning Color: `#FFB618` (Yellow)
- Danger Color: `#F6494C` (Red)
- Background: `#FFFFFF` (White)
- Text: `#000000` (Black)
- Secondary Text: `#B2B2B2` (Gray)

## 🎲 Word Lists

### Mimics Mode (20 words)
Phrases designed for gesture-based explanation, like "ФАЛШИВА УСМИВКА" (Fake Smile)

### Drawing Mode (20 words)
Phrases designed for visual explanation, like "ЛЕТЯЩА ЧИНИЯ" (Flying Saucer)

## 🔄 Game Logic

1. **Team Management**: Add/remove teams, assign random names
2. **Turn System**: Round-robin rotation through all teams
3. **Scoring**: Manual and automatic score updates
4. **Word Selection**: Random words from category-specific lists
5. **Winner Detection**: First team to reach target score wins
6. **Game Reset**: Start a new game after someone wins

## 📱 Screen Navigation

```
Start Screen → Select Screen → Word Screen → Timer Screen → Scoring Screen
                     ↓                              ↓
                Scoreboard                    Timeout Screen
```

Enjoy the game! 🎉
