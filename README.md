# 🏦 CA Monk - Modern Blog Application

A premium, high-performance blog platform built for **CA Monk** to provide a seamless reading and authoring experience for Chartered Accountancy professionals. This application demonstrates a modern React architecture with robust state management, premium aesthetics, and full CRUD functionality.

---

## 🚀 Key Features

### 💎 Premium User Experience
*   **Two-Panel Dynamic Layout**: Optimized for desktop and tablet, featuring a persistable scrollable blog list and a rich-content detail view.
*   **Modern UI (Glassmorphism)**: Developed using **Tailwind CSS** and **shadcn/ui**, featuring translucent surfaces, high contrast, and a refined "Slate" color palette.
*   **Micro-Animations**: Smooth hover transitions, interactive card lifts, and ripple effects for a premium feel.
*   **Loading Intelligence**: Integrated **Skeleton loaders** and **Toasts** for real-time user feedback during data fetching and mutations.

### ⚙️ Technical Core
*   **Server State Management**: Powered by **TanStack Query** for efficient caching, background synchronization, and automatic cache invalidation (after POST operations).
*   **Responsive Design**: Fully adaptable grid system ensuring accessibility across all devices.
*   **Rich Detail View**: Dynamic blog selection using URL parameters (React Router) to allow per-blog deep linking.
*   **Authoring Suite**: A sleek modal-based form system to create new articles with real-time state feedback.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, TypeScript |
| **State Management** | TanStack Query (v5) |
| **Styling** | Tailwind CSS 3.4, shadcn/ui |
| **Routing** | React Router Dom v7 |
| **API Client** | Axios |
| **Backend** | JSON Server (Mock REST API) |

---

## 🏁 Getting Started

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/chandu004-pixel/camonk-blog.git
cd camonk-blog

# Install dependencies
npm install
```

### 3. Running the Application
You will need two terminal windows:

**Terminal 1 (Backend API):**
```bash
npm run server
```
*API will be available at `http://localhost:3001`*

**Terminal 2 (Frontend App):**
```bash
npm run dev
```
*App will be available at `http://localhost:5173`*

---

## 📂 Project Structure

```text
src/
├── api/             # API service layer (Axios + Endpoint definitions)
├── components/      # UI Components (BlogCard, BlogList, DetailView)
│   └── ui/          # shadcn/ui atomic components
├── hooks/           # Custom React hooks (including shadcn/ui hooks)
├── lib/             # Utility functions (cn helper)
├── types/           # TypeScript interfaces and types
├── App.tsx          # Main Layout and Routing logic
└── main.tsx         # App entry point with Providers
```

---

## 📡 API Endpoints Implemented

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/blogs` | Fetches all blogs and caches them via TanStack Query. |
| `GET` | `/blogs/:id` | Fetches single blog details on demand. |
| `POST` | `/blogs` | Persists a new blog and invalidates the list cache. |

---

## ✅ Deliverables Completed
- [x] Correct implementation of TanStack Query hooks for Fetching & Mutations.
- [x] Full integration of Tailwind CSS and custom shadcn/ui themes.
- [x] Responsive two-pane dashboard layout.
- [x] Professional project organization and TypeScript typing.
- [x] Loading/Error states and User Notifications (Toast).

---

Developed with ❤️ as part of the CA Monk Frontend Interview.
