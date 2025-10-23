from fastapi import FastAPI
from backend.routers import chat, image, csv
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(title="AI Fullstack Chat App")

# CORS (cho phép frontend truy cập)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Đăng ký các router
app.include_router(chat.router, prefix="/chat", tags=["Chat"])
app.include_router(image.router, prefix="/image", tags=["Image Chat"])
app.include_router(csv.router, prefix="/csv", tags=["CSV Chat"])

@app.get("/")
def root():
    return {"message": "AI Chat API is running!"}
