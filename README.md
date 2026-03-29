# Smart-AI-Task-Manager-with-Predictive-Prioritization
Smart AI Task Manager with Predictive Prioritization – A full-stack MERN app with AI-based task prioritization, real-time updates using Socket.io, drag &amp; drop functionality, and dynamic dark/light theme.


# 🚀 Smart AI Task Manager with Predictive Prioritization

A powerful **full-stack MERN application** that intelligently manages tasks using **AI-based prioritization**, **real-time updates**, and a **modern responsive UI**.

---

## 🔥 Features

* 🧠 AI-based task prioritization (High / Medium / Low)
* ⚡ Real-time updates using Socket.io
* 🎯 Drag & Drop task management
* 🌙 Dynamic Dark / Light theme
* 📱 Fully responsive design (mobile, tablet, desktop)
* 🔍 Search, filter & sort tasks
* 🛠 CRUD operations (Create, Read, Update, Delete)
* 🔐 (Optional) User Authentication with JWT

---

## 🧱 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Axios
* React Context API
* React Beautiful DnD

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* Socket.io

### AI Integration

* OpenAI API / Rule-based prioritization logic

---

## 📂 Project Structure

/client
├── components
├── pages
├── hooks
├── context
└── utils

/server
├── controllers
├── models
├── routes
├── config
└── socket

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

---

### 2️⃣ Setup Backend

```bash
cd server
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection
OPENAI_API_KEY=your_api_key
```

Run backend:

```bash
npm run dev
```

---

### 3️⃣ Setup Frontend

```bash
cd client
npm install
npm run dev
```

---

## 🤖 AI Prioritization Logic

The app assigns task priority based on:

* Deadline proximity
* Keywords like "urgent", "important"
* Task context using AI API

---

## ⚡ Real-Time Features

Using **Socket.io**:

* Tasks update instantly across all users
* Live sync without refreshing

---

## 🎨 UI Highlights

* Clean and modern UI with Tailwind CSS
* Dark/Light mode with smooth transitions
* Fully responsive layout

---

## 🚀 Future Improvements

* 🔐 Full authentication system
* 📊 Task analytics dashboard
* 📅 Calendar integration
* 📌 Notifications & reminders

---

## 👩‍💻 Author

**Harshala Patil**
Frontend Developer | MERN Stack Enthusiast

---

## ⭐ Show Your Support

If you like this project, please ⭐ the repository!

---
