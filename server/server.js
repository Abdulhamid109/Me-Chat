import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
  },
});

const port = 3000;
const users = {};

io.on("connection", (socket) => {
  console.log(`User connected with socket id: ${socket.id}`);

  socket.on("joined", (username) => {
    users[socket.id] = username;
    console.log(`${username} with socket id ${socket.id} has joined`);

    socket.emit("welcome_message", `Welcome to the Chat App!`);
    socket.broadcast.emit("userJoined", `${username} has joined the chat`);
  });

  socket.on("message",({message,id})=>{
    io.emit("sendMessage",{username:users[id],message,id});
  })

  socket.on("disconnect", () => {
    const username = users[socket.id];
    if (username) {
      socket.broadcast.emit("chodd", `${username} left the chat`);
      console.log(`${username} disconnected`);
      delete users[socket.id];
    }
  });
});

app.get("/", (req, res) => {
  res.send("Hello world from Server");
});

httpServer.listen(port, () => {
  console.log("Server is running on port", port);
});
