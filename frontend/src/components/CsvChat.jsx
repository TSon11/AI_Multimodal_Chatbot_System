import { useState } from "react";
import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

export default function CsvChat() {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState("");

  const handleSend = async () => {
    if (!file && !url) return alert("Please upload a file or paste a URL.");
    if (!question.trim()) return alert("Please enter a question.");

    const formData = new FormData();
    if (file) formData.append("file", file);
    if (url) formData.append("url", url);
    formData.append("question", question);

    try {
      const res = await axios.post(`${API_BASE}/csv/analyze/`, formData);
      setReply(res.data.reply);
    } catch (err) {
      console.error(err);
      setReply("Error analyzing CSV.");
    }
  };

  return (
    <div className="p-3 border rounded">
      <h4>CSV Data Chat</h4>
      <div className="d-flex flex-column gap-2">
        <input type="file" accept=".csv" onChange={(e) => setFile(e.target.files[0])} />
        <input
          type="text"
          className="form-control"
          placeholder="Or paste CSV URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <input
          className="form-control"
          placeholder="Ask something about the dataset..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSend}>
          Send
        </button>
      </div>

      {reply && (
        <div className="mt-3 p-2 border bg-light rounded">
          <strong>AI:</strong>
          <p>{reply}</p>
        </div>
      )}
    </div>
  );
}
