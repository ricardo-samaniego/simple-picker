# React Components

Function components only. Use Tailwind utilities for styling.

## Rules

- Function components only; no class components (exception: Error Boundary — must be class)
- Default export for component; named exports for subcomponents if needed
- File naming: `ComponentName.js`
- Use Tailwind utility classes in `className`; add `ComponentName.css` only when custom styles are needed

## Structure

```jsx
function Button({ label, onClick }) {
  return (
    <button
      className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export default Button
```

## Props

- Destructure props in signature
- Use default values for optional: `function Card({ title = '' })`

## CSS (Tailwind + overrides)

- Prefer Tailwind utilities in JSX when using Tailwind
- Add `ComponentName.css` only for overrides or non-utility styles; import in component file
- **Without Tailwind:** Use `ComponentName.css`; BEM-style names (e.g. `.App-header`, `.App-link`); one CSS file per component
