from fastapi import APIRouter, UploadFile, Form
from backend.services.image_services import ask_about_image

router = APIRouter()

@router.post("/analyze/")
async def analyze_image(file: UploadFile, question: str = Form("")):
    """
    Nhận file ảnh và câu hỏi từ frontend, gọi OpenAI để phân tích ảnh.
    """
    image_bytes = await file.read()
    reply = await ask_about_image(image_bytes, question)
    return {"reply": reply}
