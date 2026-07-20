Read AGENTS.md first and follow it strictly.

Implement the Language Selection UI screen (`app/select-language.tsx` or `app/language.tsx`) matching the reference design in `@prompt_material/04-language-selection-screen.png`.

Requirements:
1. Top navigation header with back button "<" and centered title "Choose a language".
2. Search input with magnifying glass icon and "Search languages" placeholder.
3. "Popular" section listing popular languages.
4. Language card/row displaying:
   - Round flag badge
   - Language name
   - Learner count subtitle (e.g. "28.4M learners")
   - Selection state: active language shows purple border container and round purple checkmark icon; inactive languages show right arrow chevron `>`.
5. Toggleable "See all languages" button with globe icon.
6. Persistent state management using Zustand (`store/useLanguageStore.ts`) with AsyncStorage persistence for selected language.
7. Bottom illustration of world landmarks (`images.worldLandmarks`).
8. Reusable `LanguageCard` component in `components/LanguageCard.tsx`.

@prompt_material/04-language-selection-screen.png
