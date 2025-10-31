# Component Reuse React App

## Overview
This is a React application demonstrating **component reuse** by extracting user display logic into a reusable `UserCard` component. Users can add, view, and delete entries with name and email, with data persisted in `localStorage`. The app conditionally renders an empty state or a list of user cards.

## Features
- Add users via a form with name and email inputs.
- Display each user in a reusable `UserCard` component.
- Delete individual users with a button.
- Persist data in `localStorage` across page refreshes.
- Conditional rendering: show "No users yet" when empty, otherwise show user cards.
- Clean separation of concerns using reusable components.

## Technologies Used
- **React**: JavaScript library for building UIs.
- **React Hooks**: `useState` for state, `useEffect` for side effects.
- **JavaScript (ES6)**: Logic and event handling.
- **CSS**: Styled via `App.css` and component-level styles.
- **Component Architecture**: Reusable `UserCard` component.

## Installation and Setup
Follow these steps to run the project locally:

### Prerequisites
- [Node.js](https://nodejs.org/) (v14+)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- Code editor (e.g., [VS Code](https://code.visualstudio.com/))

### Steps
1. **Create a new React app** (if not already done):
   ```bash
   npx create-react-app component-reuse-app
   cd component-reuse-app
