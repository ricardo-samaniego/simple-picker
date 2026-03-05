# Routing

Use React Router when the app has multiple screens. Configure in `App.js`.

## Setup

```jsx
// App.js
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/orders" element={<OrderListPage />} />
      </Routes>
    </BrowserRouter>
  )
}
```

## Rules

- Define routes in `App.js` or a `Routes.js` component
- One route per page; page components live in `src/pages/`
- Use `Navigate` for redirects; `Link` / `useNavigate` for navigation
- Lazy load heavy pages: `lazy(() => import('./pages/OrderListPage'))` with `Suspense`
