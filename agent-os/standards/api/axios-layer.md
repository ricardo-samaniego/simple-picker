# API Layer (axios)

Use axios for HTTP. Centralize in `src/services/`. Expect envelope responses.

## Response Envelope

```json
{ "success": true, "data": { ... } }
{ "success": false, "error": { "code": "...", "message": "..." } }
```

- Check `success` first; read `data` or `error` accordingly
- Error responses must include both `code` and `message`

## Configuration

Base URL in config: `src/config/api.js`

- **Vite:** `import.meta.env.VITE_API_URL`
- **CRA:** `process.env.REACT_APP_API_URL` (prefix with `REACT_APP_`)

```js
// Vite
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'
// CRA
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api'
```

Create configured axios instance in `src/services/api.js`:

```js
import axios from 'axios'
import { API_BASE_URL } from '../config/api'

const api = axios.create({ baseURL: API_BASE_URL })
export default api
```

## Rules

- All API calls use `api` from `services/api.js`; no direct axios elsewhere
- One service per domain: `services/orders.js`, `services/auth.js`
- Use interceptors for auth tokens, request/response transforms
