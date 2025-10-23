import { useState } from "react";
import { sendChatMessage } from "../api/chatApi";
import MessageBubble from "./MessageBubble";

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    const reply = await sendChatMessage(input);
    setMessages([...newMessages, { role: "assistant", text: reply }]);
  };

  return (
    <div>
      <div className="border rounded p-3 mb-3" style={{ height: 400, overflowY: "auto" }}>
        {messages.map((m, i) => (
          <MessageBubble key={i} {...m} />
        ))}
      </div>
      <div className="d-flex">
        <input
          className="form-control me-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button className="btn btn-primary" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}
