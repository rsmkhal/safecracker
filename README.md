# Safe Cracker

A minimal full-stack app that runs a combination-cracking algorithm and displays the result.

## Stack

- **Backend**: Python + Flask (`app.py`)
- **Frontend**: React + Vite (`frontend/`)

## Run locally

**Backend** (terminal 1):
```bash
pip install flask
python app.py
```

**Frontend** (terminal 2):
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The frontend proxies `/api` requests to Flask on port 5000.
