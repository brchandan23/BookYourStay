# 🚀 Airbnb Project - Running Guide

This guide explains how to run the Airbnb clone project, including the backend server, frontend application, and database connection.

## 📂 Project Structure

- **`backend/`**: Contains the Node.js & Express server, API routes, and database models.
    - **Port**: Runs on `http://localhost:8080` by default.
    - **Database**: Connects to MongoDB Atlas (cloud) or local MongoDB.
- **`frontend/`**: Contains the React application (built with Vite).
    - **Port**: Runs on `http://localhost:5173` (usually).
    - **API**: Communicates with the backend on port `8080`.

---

## ⚡ Quick Start (Recommended)

The easiest way to run the entire application is using the **concurrent** command from the root directory. This starts both the backend and frontend at the same time.

1.  **Open your terminal** in the project root: `/home/chandan-b-r/Learning/Delta/Airbnb/Airbnb-Project`
2.  **Run the command**:
    ```bash
    npm run dev
    ```
3.  **Wait for output**:
    - You should see "server is listening to port 8080"
    - You should see "connected to DB"
    - You should see the Vite local URL (e.g., `http://localhost:5173`)

---

## 🛠️ Manual Startup (Step-by-Step)

If you prefer to run them separately (useful for debugging), follow these steps in **two separate terminal windows**.

### Terminal 1: Backend
1.  Navigate to the backend folder:
    ```bash
    cd backend
    ```
2.  Start the server:
    ```bash
    npm run dev
    ```
    *(Or `node app.js` if you don't have nodemon)*

### Terminal 2: Frontend
1.  Navigate to the frontend folder:
    ```bash
    cd frontend
    ```
2.  Start the React app:
    ```bash
    npm run dev
    ```

---

## 🔧 Troubleshooting

### 1. "OPS failed to fetch data" / Login Failed
- **Cause**: The frontend cannot connect to the backend.
- **Solution**:
    - Ensure the **Backend** terminal is running and shows "connected to DB".
    - Check that the backend is on port **8080**.
    - If your backend is running on a different port (e.g., 8081), update `frontend/src/api/axios.js` to match.

### 2. "EADDRINUSE: address already in use"
- **Cause**: Another program is using port 8080.
- **Solution**:
    - Stop any other running node processes.
    - Or, kill the process on port 8080: `npx kill-port 8080`

### 3. Database Connection Error
- **Cause**: Incorrect MongoDB URL or network issues.
- **Solution**:
    - Check your `.env` file in the `backend/` directory.
    - Ensure `ATLASDB_URL` is correct.
    - If using local DB, ensure MongoDB is running locally.
