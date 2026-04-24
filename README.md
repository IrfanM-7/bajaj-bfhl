# BFHL Hierarchy Processor

A full-stack application to process directed edges, build trees, and detect cycles, for the SRM Full Stack Engineering Challenge.

## Backend API

**Endpoint**: `POST /bfhl`

**Payload format**:
```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

## How to run locally

### Backend
1. `cd backend`
2. `npm install`
3. `npm start` (Runs on http://localhost:3000)

### Frontend
1. Open `frontend/index.html` in your web browser.
