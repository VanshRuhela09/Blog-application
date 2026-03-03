
**Blog Application**

A modern, client-side blog application built with React and Vite. Create, edit, search, and view blog posts with a simple, responsive UI. This README follows the structure you provided and is tailored to this codebase.

**Table of Contents**

- Features
- Technology Stack
- Local Setup
- State Management Architecture
- Deployment
- Assumptions
- Project Structure
- Author

---

## ✨ Features

- View all blog posts with preview cards (`src/pages/AllBlogs.jsx` / `src/components/BlogCard.jsx`)
- Read full post with author and details (`src/pages/BlogDetail.jsx`, `src/components/FullBlog.jsx`)
- Create new posts via a form (`src/pages/AddBlog.jsx`, `src/components/BlogForm.jsx`)
- Edit existing posts (`src/pages/EditBlog.jsx`)
- Delete posts with confirmation (`src/components/ConfirmModal.jsx`)
- Search and filter posts (`src/components/SearchBar.jsx`)
- Theme toggle (light/dark) via `ThemeContext` (`src/contexts/ThemeContext.jsx`)
- Toast notifications via `ToastContext` (`src/contexts/ToastContext.jsx` / `src/components/Toast.jsx`)
- Client-side persistence (localStorage or your backend — see notes below)
- Responsive layout and accessible components

---

## 🛠 Technology Stack

- React (function components, hooks)
- Vite (development & build tooling)
- React Router (client-side routing)
- Context API (`ThemeContext`, `ToastContext`) for cross-cutting UI concerns
- Plain CSS (project uses `src/App.css` and `src/index.css` for styles)

> This project does not include Redux by default. State for blogs is managed in components/features and can persist to `localStorage` or be wired to an API.

---

## 🚀 Local Setup

### Prerequisites

- Node.js (16+ recommended)
- npm (or yarn)

### Installation

Clone the repo and install dependencies:

```bash
git clone <repository-url>
cd Blog-application
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Available scripts are in `package.json` (typically `dev`, `build`, `preview`).

---

## 🏗 State Management Architecture

This project uses a simple, pragmatic approach:

- Context API: `ThemeContext` and `ToastContext` manage theme and notifications respectively.
- Local Component / Feature State: Blog data is handled in feature components (e.g., `src/features/Blogs/Blog.js` and page components). You can persist blog data to `localStorage` or replace these helpers with API calls to a backend.

Design rationale: keep ephemeral UI concerns in Context, and keep blog CRUD logic contained in feature modules or an API layer to avoid unnecessary global state.

---

## 🚀 Deployment

This is a static single-page React app built with Vite. Typical deployment steps:

1. Build: `npm run build` (outputs `dist/`)
2. Upload `dist/` to any static host (Netlify, Vercel, Firebase Hosting, GitHub Pages, S3 + CloudFront)

If you use client-side routing (React Router), configure your host to rewrite all routes to `index.html`.

## 🐳 Docker

This repository includes a `Dockerfile` that serves the production build using `nginx:alpine`.

Quick steps to build and run the Docker image:

1. Create a production build:

```bash
npm run build
```

2. Build the Docker image (run from the project root where the `Dockerfile` is located):

```bash
docker build -t blog-app .
```

3. Run the container, exposing port 80:

```bash
docker run -d -p 80:80 --name blog-app blog-app
```

Notes about the `Dockerfile`:

- Uses `nginx:alpine` as the base image.
- Copies `nginx.conf` from the repo into `/etc/nginx/nginx.conf` (the image removes the default `conf.d`).
- Copies the built `dist/` directory into `/usr/share/nginx/html` to serve the app.
- Exposes port `80` and runs `nginx` in the foreground.

If you change the app and want to redeploy, re-run `npm run build` then rebuild the Docker image.

---

## 📝 Assumptions

1. Client-side application — no backend included by default.
2. No authentication — all users can create/edit/delete posts.
3. Data persistence is optional — by default you may use `localStorage` or integrate a REST API.

---

## 📁 Project Structure (key files)

```
Blog-application/
├── public/
├── src/
│   ├── app/
│   │   └── Blog.js            # blog helpers used across the app
│   ├── app.css
│   ├── assets/
│   ├── components/
│   │   ├── BlogCard.jsx
│   │   ├── BlogForm.jsx
│   │   ├── ConfirmModal.jsx
│   │   ├── Footer.jsx
│   │   ├── FullBlog.jsx
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   └── Toast.jsx
│   ├── contexts/
│   │   ├── ThemeContext.jsx
│   │   └── ToastContext.jsx
│   ├── features/
│   │   └── Blogs/Blog.js
│   ├── pages/
│   │   ├── AddBlog.jsx
│   │   ├── AllBlogs.jsx
│   │   ├── BlogDetail.jsx
│   │   ├── EditBlog.jsx
│   │   └── Home.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── Dockerfile
├── package.json
├── vite.config.js
├── nginx.conf
└── README.md
```

---

## ✅ Notes & Customization

- To connect a backend API, update the blog helpers in `src/app/Blog.js` or `src/features/Blogs/Blog.js` and replace local persistence with fetch/axios calls.
- To add global state (optional), you may integrate Redux Toolkit and create a `store` under `src/app/`.

---

## 👤 Author

Vansh Ruhela

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
