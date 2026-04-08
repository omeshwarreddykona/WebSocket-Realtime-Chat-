// Get server IP automatically (or hardcode your LAN IP)
const SERVER_IP = "192.168.0.148"; // Replace with your machine LAN IP
const SERVER_PORT = 4000;

// Login/Register
if (document.getElementById("registerBtn")) {
  document.getElementById("registerBtn").onclick = async () => {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const res = await fetch(`/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    alert(data.message);
  };
}

if (document.getElementById("loginBtn")) {
  document.getElementById("loginBtn").onclick = async () => {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const res = await fetch(`/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username);
      window.location.href = `/chat.html`;
    } else alert(data.message);
  };
}

// Chat page
if (document.getElementById("joinBtn")) {
  const username = localStorage.getItem("username");
  let socket;
  let room;

  document.getElementById("joinBtn").onclick = () => {
    room = document.getElementById("roomInput").value.trim();
    if (!room) return alert("Enter room name");

    // Initialize socket
    socket = io(`http://${SERVER_IP}:${SERVER_PORT}`); // LAN IP

    // Join room
    socket.emit("joinRoom", { username, room });

    // Listen to messages
    socket.on("receiveMessage", (data) => {
      const chatBox = document.getElementById("chatBox");
      chatBox.innerHTML += `<p><b>${data.username}:</b> ${data.message}</p>`;
      chatBox.scrollTop = chatBox.scrollHeight;
    });

    document.getElementById("joinBtn").disabled = true;
    document.getElementById("roomInput").disabled = true;
  };

  document.getElementById("sendBtn").onclick = () => {
    const msg = document.getElementById("msgInput").value.trim();
    if (!msg || !room) return;
    socket.emit("sendMessage", msg); // Send message to room
    document.getElementById("msgInput").value = "";
  };
}