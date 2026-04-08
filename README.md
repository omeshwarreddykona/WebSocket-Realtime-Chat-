# WebSocket Realtime Chat

A **real-time chat application** built with **Node.js**, **Express**, **Socket.IO**, and **MongoDB**. Users can **register, login, and join chat rooms** to exchange messages instantly. Works on **LAN networks** and can be extended for Internet use.  

---

## Features

- User **registration and login**
- Join or create **chat rooms**
- **Real-time messaging** with Socket.IO
- **Multi-user support** in the same room
- Simple and responsive **frontend UI**
- LAN-ready for multiple devices in the same network

---

## Project Structure


chat-app/
├── server/
│ ├── controller/ # Login/Register and chat logic
│ ├── database/ # MongoDB connection
│ ├── models/ # User schema
│ ├── routes/ # API routes
│ ├── sockets/ # Socket.IO logic
│ └── server.js # Express + Socket.IO server
└── client/
├── index.html # Login/Register page
├── chat.html # Chat UI page
├── style.css # Frontend styling
└── app.js # Frontend JS for login, chat, and sockets


---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/WebSocket-Realtime-Chat.git
cd WebSocket-Realtime-Chat/server
Install dependencies:
npm install
Create .env in server/ and add your MongoDB URI and JWT secret:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
Start the server:
node server.js
Open the app in browser using your LAN IP:
http://192.168.x.x:4000/
Usage
Register a new account or login with existing credentials
Enter a room name and click "Join"
Start sending messages — all users in the same room see them in real-time
Multiple users on the same LAN can chat in the same room
Future Improvements
Save chat history in MongoDB
Show online users in each room
Multi-room management
Message delivery status (sent, delivered, read)
End-to-end encryption
Public Internet deployment with HTTPS
Tech Stack
Backend: Node.js, Express.js, Socket.IO
Database: MongoDB
Frontend: HTML, CSS, JavaScript
Real-time communication: WebSockets (via Socket.IO)