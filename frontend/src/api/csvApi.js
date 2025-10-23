import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

export const sendCsvMessage = async (file, prompt) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("prompt", prompt);

  const res = await axios.post(`${API_BASE}/csv`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.reply;
};
