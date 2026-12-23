<div align="center">

<img src="./Frontend/public/logo.png" alt="CodeLens Shield" height="60"/>

# CodeLens

### AI-Powered Code Review Platform

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://mongodb.com)
[![Backend on Render](https://img.shields.io/badge/Backend-Render-46E3B7?logo=render&logoColor=white)](https://codelens-1-e0t1.onrender.com/)
[![Frontend on Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?logo=vercel&logoColor=white)](https://codelens-1-e0t1.onrender.com/)

**[Live Demo →](https://codelens-frontend-tan.vercel.app/)**

</div>

---

## Overview

CodeLens is a full-stack AI-powered code review platform that helps developers analyze, review, and improve their code using **Google Gemini**. The API key is handled exclusively on the backend — never exposed to the client.

---

## Features

| Feature | Description |
|---|---|
| 🤖 AI Code Review | Powered by Google Gemini |
| 🔐 Secure API Handling | Key never leaves the backend |
| ⏱ Rate Limiting | 10 requests/min per user |
| 👤 Authentication | JWT-based with HTTP-only cookies |
| 🌐 CORS Protection | Strict origin allowlist |
| ☁️ Cloud Deployment | Production-ready on Render |

---

## Tech Stack

**Frontend** — React 18, Vite, Tailwind CSS, Axios

**Backend** — Node.js, Express.js, MongoDB + Mongoose, Google Gemini SDK, express-rate-limit

---

## Project Structure

```
CodeLens/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
├── Frontend/
│   ├── src/
│   ├── index.html
│   └── package.json
├── LICENSE
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas URI
- Google Gemini API key

### Installation

```bash
# Clone the repo
git clone https://github.com/rahulpatra/CodeLens.git
cd CodeLens

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../Frontend && npm install
```

### Environment Variables

Create `backend/.env` from the example:

```bash
cp backend/.env.example backend/.env
```

```env
GEMINI_API_KEY=your_gemini_api_key
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

> ⚠️ Never commit `.env` — it is listed in `.gitignore`

### Running Locally

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd Frontend && npm run dev
```

App runs at `http://localhost:5173`

---

## Deployment

### Backend (Render)

1. Create a **Web Service** on [Render](https://render.com)
2. Connect your GitHub repository
3. Set the following environment variables in Render dashboard:

```
GEMINI_API_KEY
MONGO_URI
JWT_SECRET
CLIENT_URL
NODE_ENV=production
```

4. Deploy — no `.env` file needed on Render

### Frontend (Vercel)

1. Import your repository on [Vercel](https://vercel.com)
2. Set the root directory to `Frontend`
3. Add the following environment variable:

```
VITE_API_URL=your_render_backend_url
```

4. Deploy

---

## Rate Limiting

AI routes are protected with `express-rate-limit`:

- **10 requests per minute** per authenticated user
- Falls back to IP address for unauthenticated requests
- IPv4 and IPv6 compatible

---

## Security

- API key stored only in server environment variables
- No secrets committed to version control
- JWT stored in HTTP-only cookies
- CORS restricted to known client origins
- Rate limiting on all AI endpoints

---

## Troubleshooting

**API key expired**
→ Generate a new key at [Google AI Studio](https://aistudio.google.com), update it in Render → Environment, then redeploy.

**GitHub secret scanning alert**
→ Revoke the exposed key immediately, verify `.env` is in `.gitignore`, and never commit secrets.

**MongoDB connection error**
→ Whitelist your Render server IP in MongoDB Atlas → Network Access.

---

## License

Distributed under the MIT License. See [LICENSE](./LICENSE) for details.

---

## Author

**Rahul Patra**

If this project helped you, consider giving it a ⭐
