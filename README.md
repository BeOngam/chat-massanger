<div align="center">

<img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
<img src="https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white" />
<img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" />
<img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />

<br/><br/>

```
 ██████╗██╗  ██╗ █████╗ ████████╗████████╗██╗   ██╗
██╔════╝██║  ██║██╔══██╗╚══██╔══╝╚══██╔══╝╚██╗ ██╔╝
██║     ███████║███████║   ██║      ██║    ╚████╔╝ 
██║     ██╔══██║██╔══██║   ██║      ██║     ╚██╔╝  
╚██████╗██║  ██║██║  ██║   ██║      ██║      ██║   
 ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝      ╚═╝      ╚═╝  
```

### ⚡ Real-time chat app — fast, clean, and minimal.

<br/>

![GitHub last commit](https://img.shields.io/github/last-commit/BeOngam/chatty?color=yellow&style=flat-square)
![GitHub repo size](https://img.shields.io/github/repo-size/BeOngam/chatty?color=yellow&style=flat-square)
![License](https://img.shields.io/badge/license-MIT-yellow?style=flat-square)

</div>

---

## 🖤 What is Chatty?

**Chatty** is a full-stack real-time messaging application built from scratch. It features instant messaging with WebSocket connections, JWT-based authentication, and a sleek dark UI with yellow accents — designed to look sharp and feel fast.

> Built as a hands-on project to explore real-time communication, auth flows, and modern full-stack architecture.

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure signup, login, and session management with HTTP-only cookies
- ⚡ **Real-time Messaging** — Powered by Socket.io for instant bidirectional communication
- 👁️ **Online Status** — See which users are currently active
- 🖼️ **Profile Management** — Update avatar and personal info
- 🎨 **Dark UI** — Custom black & yellow design system built with Tailwind CSS
- 📱 **Responsive** — Works on desktop and mobile

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Tailwind CSS, Zustand, React Router |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose |
| **Real-time** | Socket.io |
| **Auth** | JWT + bcrypt + HTTP-only cookies |
| **HTTP Client** | Axios |
| **Notifications** | React Hot Toast |

---

## 📁 Project Structure

```
chatty/
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route-level pages
│   │   ├── store/          # Zustand state management
│   │   └── lib/            # Axios instance & utilities
│   └── public/
│
├── backend/
│   ├── controllers/        # Route handlers
│   ├── models/             # Mongoose schemas
│   ├── routes/             # Express routes
│   ├── middleware/         # Auth middleware
│   └── lib/                # DB connection & socket setup
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v18+`
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repo
git clone https://github.com/BeOngam/chatty.git
cd chatty

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Environment Variables

Create a `.env` file in the `/backend` directory:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
NODE_ENV=development
```

### Run the App

```bash
# Start backend (from /backend)
npm run dev

# Start frontend (from /frontend)
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📸 Screenshots

![Screenshot 1](https://raw.githubusercontent.com/BeOngam/chat-massanger/main/Screenshot%202026-05-02%20093219.png)

![Screenshot 2](https://raw.githubusercontent.com/BeOngam/chat-massanger/main/Screenshot%202026-05-02%20093256.png)

![Screenshot 3](https://raw.githubusercontent.com/BeOngam/chat-massanger/main/Screenshot%202026-05-02%20095549.png)

![Screenshot 4](https://raw.githubusercontent.com/BeOngam/chat-massanger/main/Screenshot%202026-05-02%20095605.png)
---

## 🧠 What I Learned

- Implementing real-time features with **Socket.io** (rooms, events, online tracking)
- Structuring a full-stack app with clean separation of concerns
- Managing global client state with **Zustand**
- Handling auth securely with **JWT + HTTP-only cookies**
- Building a custom design system from scratch using **Tailwind CSS**

---

## 📌 Roadmap

- [ ] Group chats
- [ ] Message reactions
- [ ] Read receipts
- [ ] File & image sharing
- [ ] Push notifications

---

## 👤 Author

<div align="center">

**@BeOngam**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/BeOngam)

_"Built with ⚡ and too much coffee."_

</div>

---

<div align="center">
  <sub>⭐ If you liked this project, leave a star — it helps a lot!</sub>
</div>
