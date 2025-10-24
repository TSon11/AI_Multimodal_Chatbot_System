# AI_Multimodal_Chatbot_System

## I. Video demo
https://github.com/user-attachments/assets/f4420d68-3886-4cbd-bc3b-9efa6ecb1545

## II. How to Run Locally

### 1. Clone the Repository
```bash
git clone https://github.com/TSon11/AI_Multimodal_Chatbot_System.git
cd AI_Multimodal_Chatbot_System
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create a .env file inside the backend/ folder:
```
OPENAI_API_KEY=your_openai_api_key
```

Run the backend server:
```bash
uvicorn backend.main:app --reload
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend will run at:
```
http://localhost:3000
```
### 4. Access the Application

Open your browser and go to:
```
http://localhost:3000
```
You can now:

Chat with text (Text Chat)

Upload and ask questions about images (Image Chat)

Upload CSV files or URLs for data analysis (CSV Chat)


