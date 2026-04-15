# Troubleshooting Local Setup

If you are seeing a "Network Error" or cannot see items when running locally in VS Code, follow these steps:

## 1. Ensure MongoDB is Running
The backend requires MongoDB to be running locally.
- **Linux/Mac**: Run `sudo systemctl start mongod` or `brew services start mongodb-community`.
- **Windows**: Ensure the MongoDB service is running in Services.msc.

## 2. Start the Backend and Frontend Properly
Make sure you are running the application from the **root** directory using the correct command:

```bash
npm run dev
```

This command uses `concurrently` to start both the backend (port 5000) and frontend (port 5173).

## 3. Check Backend Logs
Look at the terminal where you ran `npm run dev`.
- If you see `MongoDB Connected: ...`, the backend is working.
- If you see `Error: connect ECONNREFUSED 127.0.0.1:27017`, MongoDB is not running.
- If the backend process exits immediately, it means it failed to connect to the database.

## 4. Verify Ports
- Frontend expects Backend at: `http://localhost:5000`
- Backend listens on: `5000`
- MongoDB listens on: `27017`

## 5. Common Fixes
- **Install MongoDB**: If you haven't installed it, download MongoDB Community Server.
- **Check .env**: Ensure `backend/.env` has `MONGO_URL=mongodb://localhost:27017/shopping-platform`.
