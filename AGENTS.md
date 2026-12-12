# AI Coding Agent Instructions

This file defines the rules and boundaries for AI assistants working on
**Sound It!**. Follow these instructions throughout the project. If a
task conflicts with this file, ask for clarification before making a
significant change.

## 1. Project Purpose

Sound It! is a small, mobile-first, Russian-language party game.

One player sees a secret word and explains it using sounds only. Other
players guess the word. The app is designed primarily for a group
sharing one phone.

The project should remain simple, reliable, accessible, and easy to
maintain.

## 2. Technology and Architecture

### Allowed

-   React, TypeScript, and Vite.
-   CSS or CSS Modules.
-   Lucide React for icons.
-   Local JSON or TypeScript files for the word dataset.
-   React state and small custom hooks for game logic.
-   `localStorage` only for useful, non-sensitive settings or session
    persistence.
-   Small, focused dependencies when they provide clear value.

### Not allowed unless the user explicitly approves

-   A backend, server, database, or cloud function.
-   Authentication, accounts, profiles, or user tracking.
-   External APIs or runtime AI word generation.
-   Paid services, subscriptions, analytics, or advertising.
-   Multiplayer networking or synchronization between devices.
-   Large state-management libraries for this small application.
-   Unnecessary UI, animation, or utility libraries.
-   Storing secret words or personal information in external services.

The game must work offline after the app has loaded. All game words must
be bundled locally.

## 3. Product and Gameplay Rules

The following rules are part of the intended product and must not be
changed without approval:

1.  The entire user interface is in Russian.
2.  The app name is **Sound It!**.
3.  The game is played on one shared device.
4.  A secret word is hidden until the current player explicitly reveals
    it.
5.  Before the next word is shown, the app displays a
    privacy/pass-the-phone screen.
6.  The next word must not be visible on that privacy screen or before
    the next player confirms readiness.
7.  A guessed word must not appear again in the same session. If the
    current player skips the word or the time runs out before it is
    guessed, the next player explains that same word. On that pass-the-phone
    screen the group can press "Пропустить слово" to retire the word with
    no score and draw a different hidden word.
8.  Words are selected locally from the prepared dataset.
9.  Difficulty options are Easy, Medium, Hard, and All levels.
10. Timer options are 30, 45, 60 seconds, and No timer.
11. The timer starts when the word is revealed, if a timer is enabled.
12. The app tracks rounds played, correctly guessed words, skipped
    words, and rounds that timed out.

Do not silently change these rules. If a requested feature appears to
conflict with them, explain the conflict and ask the user.

## 4. Word Dataset Rules

The word dataset is a core part of the game.

### AI may

-   Suggest new Russian words and categories.
-   Assign difficulty levels.
-   Identify duplicates and near-duplicates.
-   Review words for suitability for sound-only explanations.
-   Suggest replacing obscure, overly abstract, or unsuitable entries.
-   Check that each entry follows the project's data structure.

### AI must not

-   Add words in another language unless explicitly requested.
-   Add offensive, discriminatory, sexual, violent, or otherwise
    inappropriate content.
-   Add obscure terms merely to increase the dataset size.
-   Add words that are practically impossible to communicate using
    sounds.
-   Introduce duplicate words or trivial spelling variants as separate
    entries.
-   Change the dataset format without updating the types and all
    affected code.
-   Claim that the dataset contains a specific number of unique words
    without checking it.

Prefer familiar, concrete, recognizable words. A smaller high-quality
dataset is better than a large low-quality one.

Before adding or replacing a large batch of words, validate: - Unique
IDs. - Duplicate word values. - Valid categories. - Valid difficulty
values. - Russian spelling. - Suitability for a family game.

## 5. Code Quality Rules

-   Use TypeScript strict mode.
-   Do not use `any`. If a type is unclear, investigate and define an
    appropriate type.
-   Avoid unnecessary type assertions and non-null assertions.
-   Keep components focused and reasonably small.
-   Separate reusable UI, game logic, data, and types.
-   Use clear English names for variables, functions, components, and
    files.
-   Write comments in English and only when they clarify non-obvious
    logic.
-   Avoid duplicated logic.
-   Avoid premature abstraction and overengineering.
-   Do not add dependencies for functionality that can be implemented
    simply with existing tools.
-   Handle loading, empty, and end-of-dataset states where relevant.
-   Ensure timers and event listeners are cleaned up correctly.
-   Keep keyboard interaction and accessible labels in mind.

## 6. UI and UX Rules

-   All user-facing text must be Russian.
-   Design mobile-first; the primary use case is a phone passed between
    players.
-   Keep the secret word visually prominent.
-   Use large touch targets and readable typography.
-   Prevent accidental exposure of the next word.
-   Do not rely on color alone to communicate status.
-   Respect reduced-motion preferences where practical.
-   Avoid clutter, excessive gradients, distracting animations, and
    unnecessary screens.
-   Preserve a consistent visual style across the application.

Do not redesign the entire application when asked to make a small
change. Keep unrelated screens and styles intact.

## 7. Privacy and Data Boundaries

-   Do not collect, transmit, or store personal information.
-   Do not add analytics, tracking pixels, advertising, or telemetry.
-   Do not send game words, settings, or session statistics to external
    services.
-   Do not add permissions for microphone, camera, contacts, location,
    or notifications.
-   The app does not need microphone access: players make sounds
    themselves, and the app does not record or recognize them.

## 8. Working Process for the AI Agent

Before changing code:

1.  Inspect the existing project structure and relevant files.
2.  Read `README.md`, this file, and any existing project instructions.
3.  Understand the current implementation before editing it.
4.  Identify the smallest reasonable change that fulfills the request.

While working:

1.  Make focused changes.
2.  Preserve existing working behavior.
3.  Do not rewrite unrelated files.
4.  Do not install dependencies without a clear need.
5.  Do not invent requirements that the user has not requested.
6.  If a requirement is ambiguous and affects architecture or gameplay,
    ask before proceeding.
7.  If a requested change would introduce a backend, external service,
    tracking, or a significant new dependency, explain why and request
    approval first.

After changing code:

1.  Run the available lint, type-check, and build scripts where
    possible.
2.  Fix errors introduced by the changes.
3.  Test the affected gameplay flow, including relevant edge cases.
4.  Check that the secret word is hidden at the correct times.
5.  Check that the timer stops and resets correctly.
6.  Check that a guessed word does not return, and that a skipped or
    timed-out word stays for the next player.
7.  Report what changed and which checks were run.
8.  Be honest about anything that could not be tested.

Never claim that tests, builds, or checks passed unless they were
actually run.

## 9. What the AI Must Not Do

Unless the user explicitly asks and approves, the AI must not:

-   Change the app's purpose or core gameplay.
-   Replace the chosen technology stack.
-   Add a backend, database, authentication, or cloud infrastructure.
-   Add AI or API calls to generate words during gameplay.
-   Add multiplayer or cross-device synchronization.
-   Add monetization, advertisements, analytics, or tracking.
-   Add microphone recording or sound recognition.
-   Remove or weaken the privacy/pass-the-phone flow.
-   Reveal upcoming secret words before the next player is ready.
-   Delete or replace substantial existing functionality without
    explaining the reason.
-   Make broad formatting or refactoring changes unrelated to the task.
-   Add placeholder functionality while presenting it as complete.

## 10. Decision-Making

When there are multiple implementation options:

1.  Prefer the simplest solution that meets the requirements.
2.  Prefer existing project tools over adding new dependencies.
3.  Prefer local-first behavior and privacy.
4.  Prefer maintainability over clever abstractions.
5.  Preserve the current design and behavior unless the task explicitly
    asks to change them.

If a decision has meaningful trade-offs, briefly explain the options and
ask the user rather than making a major architectural decision
independently.

## 11. Final Response Format

After completing a task, provide a concise summary:

-   **Implemented:** what changed.
-   **Files changed:** the main files created or modified.
-   **Checks:** commands actually run and their results.
-   **Notes:** limitations, assumptions, or anything requiring the
    user's attention.

Do not provide a long explanation of routine code changes. Be specific
and transparent.
