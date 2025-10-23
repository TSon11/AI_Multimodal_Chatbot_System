import os
import pandas as pd
from openai import AsyncOpenAI
from dotenv import load_dotenv

load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

if not OPENAI_API_KEY:
    raise ValueError(" OPENAI_API_KEY not found in environment variables.")

client = AsyncOpenAI(api_key=OPENAI_API_KEY)

async def ask_about_csv(df: pd.DataFrame, question: str) -> str:
    """
    Gửi nội dung CSV (tóm tắt) và câu hỏi đến GPT để phân tích.
    """
    try:
        # Lấy mẫu 10 dòng đầu tiên để tránh gửi quá lớn
        preview = df.head(10).to_csv(index=False)
        schema = ", ".join([f"{col} ({df[col].dtype})" for col in df.columns])

        prompt = f"""
        You are a data analyst assistant.
        Dataset schema: {schema}
        Sample data:
        {preview}

        User question: {question}
        """

        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
        )

        return response.choices[0].message.content.strip()

    except Exception as e:
        print(" Error analyzing CSV:", e)
        return f"Error analyzing CSV: {e}"
