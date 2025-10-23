import { useState } from "react";
import { sendImageMessage } from "../api/imageApi";
import MessageBubble from "./MessageBubble";

export default function ImageChat() {
  const [messages, setMessages] = useState([]);
  const [file, setFile] = useState(null);
  const [prompt, setPrompt] = useState("");

  const handleSend = async () => {
    if (!file) return alert("Please upload an image!");
    if (!prompt.trim()) return alert("Please enter a question!");

    // Tạo object chứa cả text và ảnh để hiển thị
    const userMessage = {
      role: "user",
      text: prompt,
      image: URL.createObjectURL(file), // tạo link preview tạm thời cho ảnh
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const reply = await sendImageMessage(file, prompt);

      // Thêm phản hồi từ AI
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: reply },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Error processing image." },
      ]);
    }

    setPrompt("");
  };

  return (
    <div>
      {/* khung chat */}
      <div className="border rounded p-3 mb-3" style={{ height: 400, overflowY: "auto" }}>
        {messages.map((m, i) => (
          <div key={i}>
            <MessageBubble {...m} />
            {/* Nếu message có ảnh thì hiển thị ảnh */}
            {m.image && (
              <img
                src={m.image}
                alt="uploaded preview"
                style={{
                  maxWidth: "100%",
                  borderRadius: "8px",
                  marginTop: "5px",
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* phần gửi */}
      <div className="d-flex flex-column gap-2">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <input
          className="form-control"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask something about the image..."
        />
        <button className="btn btn-primary" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}
