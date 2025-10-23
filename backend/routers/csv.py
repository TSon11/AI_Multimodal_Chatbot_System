from fastapi import APIRouter, UploadFile, Form
import pandas as pd
import io
import requests
from backend.services.csv_services import ask_about_csv

router = APIRouter()

@router.post("/analyze/")
async def analyze_csv(
    file: UploadFile = None,
    url: str = Form(None),
    question: str = Form("")
):
    """
    Cho phép người dùng upload CSV hoặc nhập URL để phân tích.
    """
    try:
        # Trường hợp người dùng upload file
        if file:
            contents = await file.read()
            df = pd.read_csv(io.BytesIO(contents))
        elif url:
            response = requests.get(url)
            response.raise_for_status()
            df = pd.read_csv(io.StringIO(response.text))
        else:
            return {"error": "Please upload a CSV file or provide a URL."}

        reply = await ask_about_csv(df, question)
        return {"reply": reply, "columns": list(df.columns)}

    except Exception as e:
        return {"error": str(e)}
