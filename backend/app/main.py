from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import sessions, actions, ws

app = FastAPI(title="WordsGame API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(sessions.router)
app.include_router(actions.router)
app.include_router(ws.router)

@app.get("/")
async def root():
    return {"message": "Welcome to WordsGame API"}