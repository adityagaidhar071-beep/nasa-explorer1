# 🛸 CosmosX — NASA Space Explorer

A full-stack web application that brings NASA's open space data to life through rich visualisations and an immersive dark-space UI. Built with **React** (frontend) and **Node.js + Express** (backend).

---

## ✨ Features

| Module | Description |
|--------|-------------|
| **APOD** | Astronomy Picture of the Day — today's image, date search (back to 1995), and 9-day gallery |
| **Mars Rovers** | Browse raw photos from Curiosity, Perseverance, Opportunity & Spirit with sol/camera filters |
| **Asteroid Tracker** | Near-Earth Object feed with velocity bar chart, size-vs-distance scatter plot, and hazard filtering |
| **Earth (EPIC)** | Full-disc Earth imagery in natural and enhanced colour from DSCOVR spacecraft at L1 |

### Highlights
- 🔭 4 NASA API integrations in one app
- 📊 Interactive Chart.js data visualisations (bar + scatter)
- 🖼️ Lightbox photo viewer with lazy loading
- ⚡ Rate limiting, helmet security headers, CORS protection
- 🔄 Global error handling and loading state management
- 📱 Fully responsive design (mobile → desktop)
- 🧪 Tests: Jest + Supertest (backend), React Testing Library (frontend)

---

## 🗂️ Project Structure

```
nasa-explorer/
├── frontend/                  # React application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── __tests__/         # Component & utility tests
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── StateComponents.jsx
│   │   ├── hooks/
│   │   │   └── useFetch.js    # Generic data-fetching hook
│   │   ├── pages/
│   │   │   ├── APODPage.jsx
│   │   │   ├── MarsPage.jsx
│   │   │   ├── AsteroidsPage.jsx
│   │   │   └── EarthPage.jsx
│   │   ├── styles/
│   │   │   └── globals.css    # CSS variables + design system
│   │   ├── utils/
│   │   │   └── api.js         # Axios client + per-module API helpers
│   │   ├── App.js
│   │   └── index.js
│   ├── .env.example
│   ├── package.json
│   └── vercel.json
│
├── backend/                   # Node.js + Express API
│   ├── __tests__/
│   │   └── server.test.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── routes/
│   │   ├── apod.js
│   │   ├── mars.js
│   │   ├── neows.js
│   │   └── epic.js
│   ├── utils/
│   │   └── nasaClient.js      # Axios wrapper for NASA API
│   ├── server.js
│   ├── .env.example
│   ├── package.json
│   └── render.yaml
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A free NASA API key from [https://api.nasa.gov/](https://api.nasa.gov/) *(optional — `DEMO_KEY` works with rate limits)*

---

### 1. Clone the repository

```bash
git clone https://github.com/your-username/nasa-explorer.git
cd nasa-explorer
```

---

### 2. Backend Setup

```bash
cd backend
npm install

# Copy and configure environment variables
cp .env.example .env
```

Edit `backend/.env`:
```
NASA_API_KEY=your_nasa_api_key_here
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

Start the backend:
```bash
npm run dev      # development (nodemon)
# or
npm start        # production
```

The backend will be available at `http://localhost:5000`.

---

### 3. Frontend Setup

```bash
cd frontend
npm install

# Copy and configure environment variables
cp .env.example .env
```

Edit `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5000
```

Start the frontend:
```bash
npm start
```

The app will open at `http://localhost:3000`.

---

## 🧪 Running Tests

**Backend:**
```bash
cd backend
npm test
```

**Frontend:**
```bash
cd frontend
npm test
```

---

## 🌐 Backend API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/apod` | Today's APOD (or `?date=YYYY-MM-DD`) |
| GET | `/api/apod/gallery` | Last 9 days of APOD |
| GET | `/api/mars/photos` | Mars rover photos (`?rover=&sol=&camera=`) |
| GET | `/api/mars/rovers` | All rover info |
| GET | `/api/mars/manifest/:rover` | Mission manifest for a rover |
| GET | `/api/neows/feed` | NEO feed (`?start_date=&end_date=`, max 7 days) |
| GET | `/api/neows/stats` | NEO database statistics |
| GET | `/api/epic/latest` | Latest EPIC Earth images (`?type=natural\|enhanced`) |

---

## ☁️ Deployment

### Frontend → Vercel

1. Push the repo to GitHub
2. Import the project on [vercel.com](https://vercel.com)
3. Set root directory to `frontend`
4. Add environment variable: `REACT_APP_API_URL=https://your-backend.onrender.com`
5. Deploy

### Backend → Render

1. Create a new **Web Service** on [render.com](https://render.com)
2. Connect your GitHub repo, set root directory to `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables: `NASA_API_KEY`, `FRONTEND_URL`, `NODE_ENV=production`
6. Deploy

---

## 🛡️ Security

- **Helmet.js** — sets secure HTTP headers
- **CORS** — restricted to configured frontend origin
- **Rate limiting** — 100 requests per 15 minutes per IP
- **Input validation** — rover names, date ranges, and camera IDs validated server-side
- **API key** — stored server-side only, never exposed to the client

---

## 🔑 NASA API Key

Get a free key at [https://api.nasa.gov/](https://api.nasa.gov/).

Without a key, `DEMO_KEY` is used automatically (30 req/hour, 50 req/day limit).

---

## 🛠️ Tech Stack

**Frontend:** React 18, React Router v6, Chart.js + react-chartjs-2, Axios, CSS Variables

**Backend:** Node.js, Express, Axios, Helmet, Morgan, express-rate-limit

**Testing:** Jest, Supertest, React Testing Library

**Deployment:** Vercel (frontend), Render (backend)
