# backend/services/ai_services.py
import os
from openai import AsyncOpenAI
from dotenv import load_dotenv

# --- Load biến môi trường ---
load_dotenv(dotenv_path="./backend/.env")

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

if not OPENAI_API_KEY:
    raise ValueError(" OPENAI_API_KEY not found in environment variables.")

client = AsyncOpenAI(api_key=OPENAI_API_KEY)

# --- Hàm chính ---
async def ask_ai(prompt: str) -> str:
    """
    Gửi tin nhắn text đến GPT-4o-mini và nhận phản hồi.
    """
    try:
        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a helpful AI assistant."},
                {"role": "user", "content": prompt},
            ],
            max_tokens=300,
        )

        if not response.choices:
            return " No response from model."

        return response.choices[0].message.content.strip()

    except Exception as e:
        print(f" Error in ask_ai: {e}")
        return f"Error: {e}"
