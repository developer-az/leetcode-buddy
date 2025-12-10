# LeetCode Buddy

A premium, overlay-based companion app for LeetCode practice. Designed to sit above your browser and guide you through problems with an interview-like experience.

## Features

- **Always-on-Top Overlay**: Stays visible while you code in your browser.
- **Interview Mode**: Simulates a technical interview with a timer and an AI "interviewer" that provides hints (simulated).
- **Daily Dashboard**: Track your streaks and daily progress.
- **Flashcards**: Spaced repetition for algorithm concepts.
- **Premium UI**: Glassmorphism, dark mode, and smooth animations.

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Mode**:
    ```bash
    npm start
    ```
    This will launch the Electron app and the Vite dev server.

3.  **Build for Production**:
    ```bash
    npm run build
    ```

## Tech Stack

-   **Electron**: For the desktop overlay capabilities.
-   **React**: For the UI.
-   **Vite**: For fast development and building.
-   **Tailwind CSS** (via Vanilla CSS/Utility classes approach): Styled with custom CSS variables and flexbox/grid.
-   **Framer Motion**: For smooth transitions.
