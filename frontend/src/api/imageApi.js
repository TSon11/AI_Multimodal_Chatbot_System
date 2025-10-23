import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

export const sendImageMessage = async (file, question) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("question", question);

  const res = await axios.post(`${API_BASE}/image/analyze/`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  
  return res.data.reply;
};
