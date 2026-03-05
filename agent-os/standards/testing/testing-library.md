# Testing (Vitest/Jest + Testing Library)

Test runner: Vitest (Vite) or Jest (CRA). Same Testing Library patterns. Test behavior from the user's perspective. Use semantic queries; avoid implementation details.

## Query Priority

1. `getByRole` — button, link, heading, etc.
2. `getByLabelText` — form fields
3. `getByPlaceholderText` — when no label
4. `getByText` — visible text
5. `getByDisplayValue` — form element value
6. `getByAltText` — images
7. `getByTitle` — title attribute
8. `getByTestId` — last resort only

Use `screen`: `screen.getByRole('button', { name: /submit/i })`

## Interactions

- Use `userEvent` over `fireEvent`
- `await userEvent.click(element)`; `userEvent.type()` for typing

## Rules

- Test behavior, not implementation; avoid asserting internal state
- One test file per component: `ComponentName.test.js` colocated (Vitest/Jest pick up `*.test.js`)
- Async: use `findBy*` or `waitFor`, not `getBy*` + manual waits
