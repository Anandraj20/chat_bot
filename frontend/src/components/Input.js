import { useState } from "react";
import socket from "../socket";

function Input({ username }) {
  const [text, setText] = useState("");

  const sendMessage = () => {
    if (text.trim() === "") return;

    socket.emit("sendMessage", {
      sender: username,
      text,
    });

    setText("");
  };

  return (
    <div className="input-box">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type message..."
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default Input;
