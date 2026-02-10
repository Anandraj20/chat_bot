const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

let chatHistory = [];

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Send old messages
  socket.emit("chatHistory", chatHistory);

  // Receive new message
  socket.on("sendMessage", (data) => {
    const message = {
      sender: data.sender,
      text: data.text,
      time: new Date().toLocaleTimeString(),
    };

    chatHistory.push(message);
    io.emit("receiveMessage", message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
