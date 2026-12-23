# Cybersecurity Dashboard

A simple full-stack sample project combining a **FastAPI** backend with a **React + Vite** frontend. The dashboard monitors the backend's health status and demonstrates calling a custom test API endpoint through Vite's development proxy.

## Project Structure

```text
intern/
├── backend/
│   ├── main.py            # FastAPI application and API endpoints
│   ├── requirement.txt    # Python dependencies (fastapi, uvicorn)
│   └── .env               # Environment variables (local)
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Dashboard UI polling /health and calling /test
│   │   ├── App.css        # Dashboard styles
│   │   ├── index.css      # Base styles
│   │   └── main.jsx       # React entry point
│   ├── vite.config.js     # Vite config with proxy rules for /health and /test
│   ├── package.json       # Frontend dependencies and scripts
│   └── index.html
├── package.json           # Root package metadata
└── Readme.md
```

## API Endpoints (Backend)

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Root message confirming the API is running |
| `GET` | `/health` | Returns service status, API name, and port (`8000`) |
| `GET` | `/test` | Sample test endpoint returning a message, endpoint path, status, and UTC timestamp |

Interactive API documentation is available at `http://127.0.0.1:8000/docs` while the backend is running.

## Getting Started

### Prerequisites

- **Python** 3.10+
- **Node.js** 18+ and **npm**

### 1. Run the Backend (FastAPI)

```powershell
cd backend
pip install -r requirement.txt
py -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The backend runs at `http://127.0.0.1:8000`.

### 2. Run the Frontend (React + Vite)

In a separate terminal:

```powershell
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`. Vite proxies `/health` and `/test` requests to `http://127.0.0.1:8000`.

## Available Frontend Scripts

Run from inside `frontend/`:

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run lint` — Run Oxlint checks
- `npm run preview` — Preview the production build locally

## Repository

`https://github.com/ramachandran1902/damo_intern.git`
