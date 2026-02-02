# Memory Color Matching Game

A simple browser-based memory matching game built with vanilla JavaScript.  
Players flip cards to find matching color pairs while tracking guesses and missed matches.

## How to Play

1. Choose the number of cards.
2. Click **Start** to begin the game.
3. Click two cards to reveal their colors.
4. If the colors match, the cards stay revealed.
5. If they don’t match, they flip back.
6. The game ends when all pairs are matched.

## Scoring

- **Guesses**  
  Counts every card click.

- **Missed Matches (MMS)**  
  Increases when the player had already seen both matching cards but failed to match them.

- **Best Scores**  
  The lowest number of guesses and missed matches are saved per board size using `localStorage`.

## Features

- Adjustable number of cards (up to 40)
- Randomized card placement (Fisher–Yates shuffle)
- Best score saved per card count
- Optional visibility toggle for missed matches
- Restart button
- Confetti animation when the game is completed
- No frameworks — pure JavaScript

## Technologies Used

- JavaScript (Vanilla)
- HTML
- CSS
- localStorage
- Font Awesome (icons)
- Canvas Confetti

## How to Run

1. Download or clone the project.
2. Open `index.html` in your browser.
3. Click **Start** and play.

No installation or build step required.

## Game Logic Overview

- Cards are created dynamically based on the chosen number of pairs.
- Each color appears exactly twice.
- Players can only flip two cards at a time.
- Previously revealed cards are tracked to calculate missed matches.
- Best scores are stored separately for each board size.

## Project Structure

- index.html
- style.css
- script.js
- README.md

## Customization

- **Colors** can be edited in the `availableColors` array in `script.js`.
- **Maximum number of cards** can be adjusted in the input validation logic.
- **Missed match visibility** preference is saved between sessions.

## License

This project is free to use for learning and personal projects.