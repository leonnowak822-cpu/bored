# Curio — Random Question App

A responsive vanilla HTML/CSS/JavaScript question app. It presents one randomly selected multiple-choice question at a time, gives immediate feedback, and avoids repeats until the question deck has been used.

## Run locally

1. Unzip the project.
2. Open `index.html` in a modern browser.

No build tools or package installation are required. Google Fonts are loaded from the web; system fonts are used as fallback.

## Project structure

- `index.html` — semantic page structure, navigation, quiz and sign-in/register modal.
- `styles.css` — responsive layout, light/dark themes, transitions and component styling.
- `app.js` — question bank, shuffle/deck logic, answer feedback, navigation, theme persistence and demo account UI.

## Customize questions

Edit the `questions` array near the top of `app.js`. Each question has:
- `category`: short category label
- `question`: question text
- `answers`: array of four answer strings
- `correct`: zero-based index of the correct answer
- `explanation`: feedback shown after an answer

## Important authentication note

The sign-in/register screen is a front-end demonstration only. It stores demo account data in browser `localStorage`, including the password in plain text. This is intentionally not suitable for real users or production. A real application must use a secure backend, password hashing (for example Argon2id or bcrypt), HTTPS, session management, CSRF protections and appropriate privacy controls.

## Next improvements

- Connect a real question API or editable question database.
- Add question difficulty and topic filters.
- Add a backend authentication service.
- Add unit tests and accessibility testing.
