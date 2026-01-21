# React Routing (React + Vite)

This project demonstrates **client-side routing in React** using **react-router-dom**, built on top of **Vite** for fast development and Hot Module Replacement (HMR).

🔗 Repository: [https://github.com/devparamjeet/react-routing](https://github.com/devparamjeet/react-routing)

---

## 🚀 Tech Stack

* **React**
* **Vite**
* **react-router-dom**
* **ESLint**

---

## 📌 Project Purpose

The main goal of this project is to:

* Learn and implement **React Routing**
* Understand **SPA (Single Page Application)** navigation
* Use **react-router-dom** for page transitions without reload
* Maintain a clean and minimal routing structure

---

## 🧭 Routing Features Implemented

* Browser-based routing using `BrowserRouter`
* Page navigation using `Routes` and `Route`
* Multiple pages/components with different routes
* Clean URL handling without page refresh
* Centralized routing setup

---

## 🗂️ Example Routing Structure

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

---

## 📦 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/devparamjeet/react-routing.git
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start development server

```bash
npm run dev
```

---

## ⚡ Vite + React Setup

This project uses **Vite** for a fast and optimized React development experience.

Available official plugins:

* **@vitejs/plugin-react** – Uses Babel for Fast Refresh
* **@vitejs/plugin-react-swc** – Uses SWC for faster builds

---

## 🛠️ Future Improvements

* Nested routes
* Dynamic routes (`/user/:id`)
* Protected routes (authentication based)
* 404 Not Found page
* Layout-based routing

---

## 👨‍💻 Author

**Paramjeet Chaudhary**
Full Stack Modern Web Developer

---

## ⭐ Support

If this project helped you understand React Routing:

* ⭐ Star the repository
* 🍴 Fork it
* 📢 Share it with others
