
from datetime import datetime, timezone
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Cybersecurity Dashboard API")

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Cybersecurity API is running"}

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "Cybersecurity Backend",
        "api": "FastAPI",
        "port": 8000
    }

@app.get("/test")
def test_endpoint():
    return {
        "message": "Test endpoint is working!",
        "endpoint": "/test",
        "status": "ok",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }
