# 🏦 CA Monk - Modern Blog Application

A premium, high-performance blog platform built for **CA Monk** to provide a seamless reading and authoring experience for Chartered Accountancy professionals. This application demonstrates a modern MERN architecture with JWT authentication, premium glassmorphism aesthetics, and full CRUD functionality.

---

## 🚀 Key Features

### 💎 Premium User Experience
*   **Glassmorphism UI**: Developed using **Tailwind CSS** and **shadcn/ui**, featuring translucent surfaces, backdrop blurs, and a refined Teal/Amber palette.
*   **Rich Text Authoring**: Integrated **Quill** editor for creating professionally formatted articles.
*   **Dark Mode**: Native dark/light mode support with persistent user preference.
*   **Two-Panel Dynamic Layout**: Optimized for desktop and mobile, with fluid transitions and responsive master-detail view.

### ⚙️ Technical Core
*   **Full Auth System**: Secure User Registration and Login using **JWT** and **Bcrypt**.
*   **Server State Management**: Powered by **TanStack Query (v5)** for efficient caching and optimistic updates.
*   **MERN Stack**: Robust Node.js/Express backend with MongoDB Atlas database.
*   **Search & SEO**: Server-side full-text search and SEO-friendly article views.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, TypeScript, TanStack Query, React Router |
| **Styling** | Tailwind CSS 3.4, shadcn/ui, Lucid Icons |
| **Editor** | React Quill (Rich Text Editor) |
| **Backend** | Node.js, Express, JWT, Bcrypt |
| **Database** | MongoDB Atlas |

---

## 🏁 Getting Started

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB** (Local or Atlas URI)

### 2. Backend Setup
```bash
cd backend
npm install
# Update .env with your MONGO_URI and JWT_SECRET
node seeder -i  # Seed initial data from db.json
npm start
```
*Backend will run at `http://localhost:6500`*

### 3. Frontend Setup
```bash
# In the root directory
npm install
npm run dev
```
*Frontend will run at `http://localhost:5173`*

---

## 📂 Project Structure

```text
├── backend/            # Express Server
│   ├── config/         # DB Connection
│   ├── controllers/    # API Logic
│   ├── models/         # Mongoose Schemas
│   └── routes/         # Endpoint Definitions
├── src/                # React Frontend
│   ├── api/            # API service layer (Axios)
│   ├── components/     # UI Components (BlogCard, Auth, Editor)
│   ├── types/          # TypeScript definitions
│   └── App.tsx         # Main Layout & Auth Logic
└── db.json             # Original mock data (used for seeding)
```

---

## ✅ Requirements Fulfilled
- [x] **Functionality**: Full CRUD + Auth + Search.
- [x] **Backend**: Express + MongoDB + JWT.
- [x] **UI/UX**: Premium Glassmorphism + Micro-animations + Dark Mode.
- [x] **Rich Text**: Integrated professional WYSIWYG editor.
- [x] **Responsiveness**: Mobile-first design with master-detail pattern.

---

Developed with ❤️ for the CA Monk Engineering Team.
