# State Management

Use React built-ins only. No extra state libraries unless clearly needed.

## When to use what

- **useState** — Local UI state (open/closed, input value)
- **useReducer** — Complex local state or when next state depends on previous
- **Context** — Shared state across distant components (theme, auth)
- **Lifting state** — Shared state between siblings; keep as low as possible

## Rules

- Start local; lift only when multiple components need the same state
- Add Context when prop drilling hurts (3+ levels); keep scoped and small
- Split Context by concern: AuthContext, ThemeContext
- No Redux/Zustand until built-ins are clearly insufficient
