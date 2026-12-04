from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.routers.auth import router as auth_router
from app.routers.projects import router as projects_router
from app.routers.tasks import router as tasks_router
from app.routers.dashboard import router as dashboard_router

app = FastAPI(
    title=settings.APP_NAME,
    description="Backend API for the ARTH project management platform",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
   allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:8080",
    "http://127.0.0.1:8080",
    "https://arth-project-management-platform-ixs35mw9c.vercel.app"
    
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth_router)
app.include_router(projects_router)
app.include_router(tasks_router)
app.include_router(dashboard_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to ARTH Project Management Platform API"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }