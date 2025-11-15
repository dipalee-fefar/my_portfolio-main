# uvicorn app.main:app --host 0.0.0.0 --port 7000 --reload

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.contact_routes import router as contact_router
from app.config import settings

app = FastAPI(title="Portfolio API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Portfolio API is running!", "status": "healthy"}

@app.get("/test")
async def test():
    return {"message": "Test endpoint working!"}

@app.get("/api/test")
async def api_test():
    return {"message": "API test endpoint working!"}

# Include contact router
app.include_router(contact_router, prefix="/api/contact")

@app.get("/debug/routes")
async def debug_routes():
    routes = []
    for route in app.routes:
        routes.append({
            "path": route.path,
            "methods": route.methods if hasattr(route, 'methods') else [],
            "name": route.name if hasattr(route, 'name') else "Unknown"
        })
    return {"routes": routes}
