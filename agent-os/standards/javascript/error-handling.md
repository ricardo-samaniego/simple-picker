# Error Handling

Surface API errors via toasts. Use error boundaries for render crashes.

## API Errors

- Catch in service layer; surface to callers
- Show user-facing messages with toasts (lightweight lib or custom component)
- Map envelope `error.code` / `error.message` to toast text
- Log full error client-side; never expose stack traces to users

## Error Boundaries

- Wrap route-level or critical sections
- On error: render fallback UI (retry, generic message)
- Log `error` and `errorInfo` in `componentDidCatch`
- Note: Error boundaries must be class components (React limitation)

```jsx
<ErrorBoundary fallback={<ErrorFallback />}>
  <Page />
</ErrorBoundary>
```

## Rules

- Always handle API errors; no unhandled rejections
- Toasts for transient feedback; inline messages for form validation
