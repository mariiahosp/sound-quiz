# Build a Sound Guessing Party Game — Sound It!

## Project Overview

Build a lightweight, responsive web application called **Sound It!** — a party game inspired by sound-only guessing games.

The main idea is simple: one player receives a secret word and must explain it to the other players using sounds ONLY.

Players cannot:
- Speak actual words or sentences.
- Use gestures or act out the word physically.
- Show objects or use visual clues.
- Spell, pronounce, or describe the word verbally.

They can only make sounds, imitate noises, and use their voice creatively.

The application should be suitable for family game nights and groups of friends.

The app must work entirely on the client side. No backend, authentication, database, or external API is needed.

## 1. Technology Stack

Use:
- React
- TypeScript
- Vite
- CSS (or CSS Modules)
- Lucide React for icons

Requirements:
- Use strict TypeScript.
- Avoid `any`.
- Keep the architecture simple and maintainable.
- Use reusable components.
- Store the word dataset locally in JSON or TypeScript.
- Use localStorage only if needed for preserving game settings or session progress.

Do not introduce unnecessary libraries or complex architecture.

## 2. Language

The entire application UI must be in Russian.

All categories and words must also be in Russian.

The code, component names, variables, and comments should be in English.

## 3. Main Features

### 3.1. Home Screen

Create a welcoming and visually appealing home screen.

Display:
- App name: Sound It!
- A short description explaining the game.
- A prominent "Почати гру" button.
- A settings section.

Game settings:
- Difficulty:
  - Легка
  - Середня
  - Складна
  - Усі рівні
- Round duration:
  - 30 seconds
  - 45 seconds
  - 60 seconds
  - No timer

The default difficulty should be "Усі рівні", and the default timer should be 45 seconds.

### 3.2. Game Screen

The game screen is the main part of the application.

When a new round starts:
1. Randomly select a category.
2. Randomly select a word from that category according to the selected difficulty.
3. Display the category and the secret word.
4. Start the timer if enabled.

The secret word must be visually prominent and easy to read from a phone screen.

Example:

Category: Тварини

Secret word: ЛОШАДЬ

Time remaining: 45 seconds

The player must explain the word using sounds only.

Provide the following controls:
- "Відкрити слово" — reveal the secret word.
- "Вгадав!" — mark the word as guessed.
- "Пропустити" — the current player did not get the word guessed. The same word passes to the next player.
- "Наступний раунд" — after the timer runs out, pass the same unguessed word to the next player.

Important: The secret word must NOT be visible before the player explicitly chooses to reveal it.

On the hidden-word screen, before "Відкрити слово", show the category so the player knows it before the explanation starts. Keep the word itself hidden. The privacy screen still hides both the category and the word.

When the player finishes their turn, allow them to hide the word before passing the phone to another player.

### 3.3. Privacy / Pass-the-Phone Mechanism

This is an important feature.

The application is intended for a group of people sharing one phone.

Implement a simple privacy screen between rounds.

Flow:
1. A player presses "Наступний раунд".
2. The current word disappears immediately.
3. Display a neutral screen with a message:
   "Передай телефон наступному гравцю".
4. Show a button: "Я готовий / готова".
5. Only after pressing this button should the next secret word appear.

Never display the next word on the screen before the next player confirms readiness.

The category and word must remain hidden on the privacy screen.

### 3.4. Timer

Implement a countdown timer.

Requirements:
- Start automatically when the word is revealed.
- Display the remaining time clearly.
- Visually highlight the final 10 seconds.
- When time reaches zero, show a clear indication that the round is over.
- Allow the player to continue. The same word stays for the next player, because it was not guessed.
- Clean up timer intervals when the component unmounts or the round changes.

When "No timer" is selected, do not display a countdown.

### 3.5. Word Management

Create a local dataset containing at least 300 unique words.

Organize words into categories.

Suggested categories:
- Тварини
- Птахи
- Комахи
- Предмети побуту
- Техніка
- Транспорт
- Природа
- Професії
- Їжа
- Музичні інструменти
- Спорт
- Персонажі та казкові істоти
- Дії та процеси
- Побутові ситуації

Each word must have:
- A unique ID.
- A category.
- A word.
- A difficulty level (easy, medium, hard).

Example data structure:

```ts
interface GameWord {
  id: string;
  category: string;
  word: string;
  difficulty: "easy" | "medium" | "hard";
}
```

Example:

```json
[
  {
    "id": "animal-001",
    "category": "Тварини",
    "word": "Лошадь",
    "difficulty": "easy"
  },
  {
    "id": "object-001",
    "category": "Предмети побуту",
    "word": "Пилосос",
    "difficulty": "medium"
  },
  {
    "id": "profession-001",
    "category": "Професії",
    "word": "Археолог",
    "difficulty": "hard"
  }
]
```

### 3.6. Word Quality Requirements

This is especially important..

The game is based on explaining words through sounds only, so not every random word is suitable.

Follow these rules when creating the dataset:

- Prefer words that can be represented or recognized through sounds.
- Include animals, vehicles, machines, musical instruments, household objects, natural phenomena, actions, and recognizable situations.
- Easy words should be immediately recognizable through common sounds.
- Medium words should require some creativity.
- Hard words should be more challenging but still possible to explain through sounds.
- Avoid overly abstract concepts, obscure terminology, rare words, and words that cannot reasonably be represented through sound.
- Avoid duplicates and near-duplicates.
- Do not include offensive, inappropriate, or adult content.
- Make the dataset varied and suitable for family game nights with children and adults.

Do not generate words dynamically during gameplay. All words must be prepared in advance and stored locally.

### 3.7. Word Tracking

Implement word tracking.

Requirements:
- A new word is chosen only after the current word is guessed.
- If the player skips the word, or the timer runs out before anyone guesses it, the next player must explain the same word.
- The privacy screen may say that the word was not guessed, but it must still hide the word itself.
- On that screen, offer "Пропустить слово". It retires the word with no score for anyone and selects a different word, which stays hidden until the next player is ready.
- Once a word has been guessed, do not show it again in that session.
- When every word for the selected difficulty has been guessed, show a message explaining that the words have run out.
- Offer the option to restart the game with a fresh randomized word order.

### 3.8. Game Statistics

Keep statistics for the current session:
- Total rounds played.
- Correctly guessed words.
- Skipped words.
- Words that ran out of time.

Display these statistics on a simple results screen when the player ends the game.

Do not overcomplicate scoring or introduce team management.

### 3.9. Game Session Persistence (Progress Saving)

The application must automatically save and restore the current game session using `localStorage`.

The goal is to prevent players from losing their progress if they accidentally refresh the page, close the browser tab, or reopen the application.

Requirements:

- Automatically save the current game session after every relevant state change.
- Persist the following information:
  - Current game session status.
  - Current word ID.
  - List of already used word IDs.
  - Total rounds played.
  - Correctly guessed words.
  - Skipped words.
  - Words that ran out of time.
  - Selected difficulty.
  - Selected timer duration.
  - Remaining timer value, when applicable.
- Restore the active game session when the application is reopened or the page is refreshed.
- Do not reset statistics or used words when restoring an existing session.
- Never reveal the secret word automatically after restoring a session.
- After restoring an active session, always display the privacy/pass-the-phone screen first.
- Require the player to explicitly confirm readiness before revealing the current word again.
- If a session has already been completed, display the results screen instead of restoring an active game.
- Starting a new game must create a fresh session and reset the previous session's statistics and used-word history.
- Handle missing, invalid, or corrupted localStorage data gracefully without crashing the application.
- Do not use a backend, database, or external storage service.

Important: Session persistence must not compromise the privacy mechanism. The secret word must never become visible automatically after a page reload or application restart.

## 4. Design and User Experience

Create a modern, friendly, playful interface.

Design direction:
- Minimalistic but visually engaging.
- Warm, welcoming atmosphere.
- Rounded cards and buttons.
- Clear typography.
- Subtle animations and transitions.
- Good contrast and readable text.
- Mobile-first responsive design.

The application will primarily be used on smartphones, so optimize for mobile screens.

Avoid excessive visual elements, unnecessary gradients, and clutter.

The secret word should be the main visual focus of the game screen.

Use a consistent color palette and design system.

## 5. Responsive Design

The application must work properly on:
- Mobile phones.
- Tablets.
- Desktop browsers.

On mobile:
- Buttons should be large enough for comfortable tapping.
- The secret word should be readable without zooming.
- No horizontal scrolling.
- Layout should adapt to both portrait and landscape orientations.

## 6. Project Structure

Keep the project structure clean and logical.

Suggested structure:

```text
src/
  assets/
  components/
    Button.tsx
    Timer.tsx
    PrivacyScreen.tsx
    DifficultySelector.tsx
  data/
    words.json
  hooks/
    useTimer.ts
  pages/
    HomePage.tsx
    GamePage.tsx
    ResultsPage.tsx
  types/
    game.ts
  utils/
    wordSelector.ts
  App.tsx
  main.tsx
  index.css
```

You may adjust the structure if there is a clear reason.

## 7. Important Implementation Details

- The game must work offline after the initial page load.
- No external API calls.
- No backend.
- No user registration.
- No external word-generation services.
- Ensure random word selection is fair.
- Choose a new word only after the current one is guessed. Keep the same word for the next player when it was skipped or timed out.
- Make sure the timer does not continue running after the round ends.
- Handle edge cases, such as running out of available words.
- Keep game state predictable and easy to maintain.
- Make sure all buttons perform their intended actions.

## 8. Final Deliverables

Implement the complete working application, not just a visual mockup.

After implementation:
1. Ensure the project starts with `npm run dev`.
2. Verify that TypeScript has no errors.
3. Verify that all game flows work correctly.
4. Verify that the timer behaves correctly.
5. Verify that a guessed word does not return, and that a skipped or timed-out word stays for the next player.
6. Verify that the privacy screen hides the secret word.
7. Verify mobile responsiveness.
8. Provide a short README with installation and startup instructions.

Start by setting up the project and implementing the application step by step.

Prioritize a fully functional and polished game over unnecessary features.