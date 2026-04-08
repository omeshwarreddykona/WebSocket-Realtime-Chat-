export const chatSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("joinRoom", ({ username, room }) => {
      socket.username = username;
      socket.room = room;
      socket.join(room);

      socket.to(room).emit("receiveMessage", {
        username: "System",
        message: `${username} joined the room`,
      });
    });

    socket.on("sendMessage", (msg) => {
      io.to(socket.room).emit("receiveMessage", {
        username: socket.username,
        message: msg,
      });
    });

    socket.on("disconnect", () => {
      if (socket.username && socket.room) {
        socket.to(socket.room).emit("receiveMessage", {
          username: "System",
          message: `${socket.username} left the room`,
        });
      }
      console.log("User disconnected:", socket.id);
    });
  });
};