const socket = io("https://your-backend-url.onrender.com");

socket.on("connect", () => {
  console.log("Connected to server as", socket.id);
});
