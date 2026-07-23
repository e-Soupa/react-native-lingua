# PostHog post-wizard report

The wizard integrated PostHog into the Expo application using `posthog-react-native`, environment-backed Expo public configuration, default autocapture, authenticated user identification, exception capture around authentication failures, and targeted business events for onboarding, authentication, language choice, and sign-out. TypeScript validation passes.

| Event | Description | File |
|---|---|---|
| `onboarding_started` | A visitor starts the account creation journey from onboarding. | `src/app/onboarding.tsx` |
| `sign_in_code_requested` | A user successfully requests an email verification code for sign-in. | `src/app/(auth)/signin.tsx` |
| `user_signed_in` | A user completes email-code or social sign-in. | `src/app/(auth)/signin.tsx` |
| `sign_up_code_requested` | A user successfully creates a pending account and requests email verification. | `src/app/(auth)/signup.tsx` |
| `user_signed_up` | A user completes email-code or social account creation. | `src/app/(auth)/signup.tsx` |
| `authentication_failed` | An authentication attempt fails, categorized by flow, method, and stage without personal data. | `src/app/(auth)/signin.tsx`, `src/app/(auth)/signup.tsx` |
| `language_selected` | A learner selects a course language. | `src/app/select-language.tsx` |
| `all_languages_opened` | A learner expands the language catalog beyond popular courses. | `src/app/select-language.tsx` |
| `user_signed_out` | An authenticated user signs out of the application. | `src/app/index.tsx` |

## Next steps

We've built insights and a dashboard to monitor user behavior from the newly instrumented events:

- [Analytics basics dashboard (wizard)](https://eu.posthog.com/project/228845/dashboard/839099)
- [Signup conversion funnel (wizard)](https://eu.posthog.com/project/228845/insights/jg2zxopz)
- [Authentication failures (wizard)](https://eu.posthog.com/project/228845/insights/7J3PWWoH)
- [Language selections (wizard)](https://eu.posthog.com/project/228845/insights/O471HbpQ)
- [Sign-ins and sign-outs (wizard)](https://eu.posthog.com/project/228845/insights/xU65kv6A)
- [Language catalog expansion (wizard)](https://eu.posthog.com/project/228845/insights/F9ToqXXv)

## Verify before merging

- [ ] Run a full production build (the wizard only verified the files it touched) and fix any lint or type errors introduced by the generated code.
- [ ] Run the test suite — call sites that were rewritten or instrumented may need updated mocks or fixtures.
- [ ] Add `EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN` and `EXPO_PUBLIC_POSTHOG_HOST` to `.env.example` and any bootstrap scripts so collaborators know what to set.
- [ ] Confirm the returning-visitor path calls `identify` after Clerk restores an authenticated user.

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.
