# Redux Client

A demo React application that showcases three different state‑management approaches built on top of the same UI:

| Branch | Purpose | Libraries |
|--------|---------|-----------|
| **main** | Vanilla Redux workflow | `redux`, `@reduxjs/toolkit`, `react-redux` |
| **saga** | Side‑effect management with Redux‑Saga | Everything in **main** + `redux-saga` |
| **tanstack-react-query** | Data‑synchronisation via React Query | Everything in **main** + `@tanstack/react-query` |

---

## Getting Started

```bash
# 1. Clone the repo and choose a branch
git clone <repo-url>
cd redux-client

# 2. Install dependencies
yarn

# 3. Start the mock back‑end (in another terminal / folder)
git clone https://github.com/BaoDuong254/redux-server
cd redux-server && yarn && yarn dev   # serves at http://localhost:8000

# 4. Run the client
yarn dev
````

The dev server (Vite) will open on [http://localhost:5173](http://localhost:5173) by default and hot‑reload on file changes.
