# Doctor Recommendation System

A full-stack application that recommends doctors based on disease and city.

## Project Structure

```
doctor-recommendation-system/
├── backend/          # FastAPI backend server
├── frontend/         # React frontend application
└── README.md         # This file
```

## Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the server on port 8003:
   ```bash
   uvicorn app.main:app --port 8003 --reload
   ```

The backend will be available at `http://127.0.0.1:8003`

## Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will open at `http://localhost:3000`

## API Endpoints

- `GET /` - Home endpoint
- `GET /recommend/?disease={disease}&city={city}` - Get doctor recommendations

## Features

- Search doctors by disease and city
- View detailed doctor information
- Responsive UI with React components
- FastAPI backend with CORS support

## Technologies

- **Backend**: FastAPI, Uvicorn, Python
- **Frontend**: React, JavaScript
- **Data**: JSON

### to run backend
uvicorn app.main:app --reload --port 8003

### to run frontend
npm start