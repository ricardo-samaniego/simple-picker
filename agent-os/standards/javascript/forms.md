# Forms

Controlled components. Client-side validation for UX; server-side as source of truth.

## Validation

- **Client:** Format, required fields, length; immediate feedback
- **Server:** Business rules, uniqueness, security; authoritative
- Validate on blur and submit; avoid validating on every keystroke for long inputs

## Error display

- Inline under each field for field-specific errors
- Optional form-level summary for general errors
- Use `aria-describedby` or `id` to associate errors with inputs

## Rules

- Controlled inputs: `value` + `onChange`; single source of truth in state
- Use `label` + `htmlFor`; never rely on placeholder alone for labels
- Disable submit while submitting; show loading state to prevent double submit
