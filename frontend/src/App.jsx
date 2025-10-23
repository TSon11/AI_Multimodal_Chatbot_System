import { useState } from "react";
import ChatBox from "./components/ChatBox";
import ImageChat from "./components/ImageChat";
import CsvChat from "./components/CsvChat";
import "./App.css";

export default function App() {
  const [tab, setTab] = useState("chat");

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <h3 className="mb-4 text-center">AI Fullstack Simple Demo</h3>

        <div className="btn-group mb-3 w-100">
          <button
            className={`btn ${tab === "chat" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setTab("chat")}
          >
            Chat
          </button>
          <button
            className={`btn ${tab === "image" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setTab("image")}
          >
            Image Chat
          </button>
          <button
            className={`btn ${tab === "csv" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setTab("csv")}
          >
            CSV Chat
          </button>
        </div>

        {tab === "chat" && <ChatBox />}
        {tab === "image" && <ImageChat />}
        {tab === "csv" && <CsvChat />}
      </div>
    </div>
  );
}
