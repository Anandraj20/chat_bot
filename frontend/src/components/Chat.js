import { useEffect, useState } from "react";
import socket from "../socket";
import Input from "./Input";

const username = prompt("Enter your name");

function Chat() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("chatHistory", (history) => {
      setMessages(history);
    });

    socket.on("receiveMessage", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => socket.off();
  }, []);

  return (
    <div className="chat-container">
      <h2>💬 Real-Time Chat</h2>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${
              msg.sender === username ? "my-message" : "other-message"
            }`}
          >
            <div className="sender">{msg.sender}</div>
            <div>{msg.text}</div>
            <div className="time">{msg.time}</div>
          </div>
        ))}
      </div>

      <Input username={username} />
    </div>
  );
}

export default Chat;
