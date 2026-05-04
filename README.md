# Node Flow Editor

A highly scalable, config-driven visual node editor built with React Flow, Zustand, and FastAPI. 

This project implements a dynamic graph-based UI where users can drag, drop, and connect different types of nodes to form a Directed Acyclic Graph (DAG). The backend verifies the pipeline structure to ensure no cycles exist.

## What's Inside

I focused heavily on keeping the code clean, DRY, and the UI looking polished. Here are the main features:

- **Config-Driven Base Node**: Instead of manually positioning handles (calculating percentages) for every single node type, I built a central `BaseNode` component. You just pass it a simple config object with your inputs and outputs, and it automatically spaces out the handles evenly and adds the variable names next to them. This makes adding new node types incredibly fast and keeps the codebase DRY.
- **Dynamic Text Node**: If you type `{{ input }}` in a Text node, it automatically creates a new target handle on the left side. I added debouncing to the regex parser so it doesn't lag while typing, and used a `Set` to prevent duplicate handles if you type the same variable twice.
- **Clean UI**: I moved away from the default React Flow styling. The UI features a dark theme, subtle glassmorphism, custom node headers, and nice toast notifications instead of ugly browser alerts.
- **DAG Verification**: When you click "Submit Pipeline", it sends the nodes and edges to the FastAPI backend, which runs a cycle detection algorithm to verify if it's a valid DAG.

## Tech Stack

- **Frontend**: React, React Flow, Zustand (for state management)
- **Backend**: Python, FastAPI
- **Styling**: Vanilla CSS

---

## How to Run Locally

### 1. Start the Backend

Open a terminal and go into the `backend` folder:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows use: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

_Note: The backend runs on `localhost:8000`. Keep it running so the frontend can talk to it._

### 2. Start the Frontend

Open a second terminal and go into the `frontend` folder:

```bash
cd frontend
npm install
npm run start
```

_The app will open automatically at `http://localhost:3000`._
