from fastapi import APIRouter
from pydantic import BaseModel
from backend.services.ai_services import ask_ai

router = APIRouter()

class ChatRequest(BaseModel):
    prompt: str

@router.post("/")
async def chat(request: ChatRequest):
    reply = await ask_ai(request.prompt)
    return {"reply": reply}
