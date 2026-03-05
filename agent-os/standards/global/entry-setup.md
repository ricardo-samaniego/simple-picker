# Entry and App Setup

Keep `index.js` minimal. Use `App.js` as root component.

## index.js

- Create root with `ReactDOM.createRoot`
- Wrap in `React.StrictMode`
- Render `App`; no routing or providers here
- Import global styles (`index.css`)

## App.js

- Root layout; hosts providers (Router, theme) when added
- Renders top-level structure or route outlet

## reportWebVitals (CRA)

CRA includes `reportWebVitals.js`; called from `index.js`. Pass `console.log` for dev or an analytics callback for prod. Optional—can remove if unused.

## Rules

- Add Router in `App.js` when needed, not in `index.js`
- Providers wrap children in `App.js`
- Keep `index.js` under ~15 lines
