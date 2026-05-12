# FixIt — Infrastructure Issue Reporting System

A MERN stack PWA that lets citizens report local infrastructure issues with AI assistance and map-based management.

## Features

- **Report submission** — select issue type, describe, auto-capture GPS location, upload photos
- **AI Chat Assistant** — floating AI assistant (Claude Haiku) to guide reporting
- **AI Summaries** — automatically generated on each new report
- **Map Dashboard** — Leaflet map with colour-coded markers (New/In Review/Resolved)
- **PWA** — installable, offline-capable with service worker
- **Mobile-first** — responsive design optimised for phones

## Tech Stack

| Layer    | Technology                       |
|----------|----------------------------------|
| Frontend | React 18, Vite, React Router v6  |
| Map      | Leaflet + React-Leaflet          |
| Backend  | Node.js, Express.js              |
| Database | MongoDB + Mongoose               |
| AI       | Anthropic Claude Haiku           |
| Storage  | Local disk (Multer)              |

## Prerequisites

- Node.js ≥ 18
- MongoDB running locally (`mongodb://localhost:27017`) or a MongoDB Atlas URI
- An Anthropic API key (free tier works) — [console.anthropic.com](https://console.anthropic.com)

## Setup

### 1. Clone & configure environment

```bash
cd infrastructure-reporter
cp .env.example server/.env
```

Edit `server/.env`:
```
MONGODB_URI=mongodb://localhost:27017/infrastructure-reporter
PORT=5000
NODE_ENV=development
ANTHROPIC_API_KEY=sk-ant-...
```

### 2. Install dependencies

```bash
# Install root dev tools
npm install

# Install server & client dependencies
npm run install:all
```

### 3. Run in development

```bash
npm run dev
```

This starts:
- **Server** on http://localhost:5000
- **Client** on http://localhost:5173

Open http://localhost:5173 in your browser.

## API Endpoints

| Method | Path                        | Description              |
|--------|-----------------------------|--------------------------|
| GET    | /api/reports                | List reports (filterable)|
| GET    | /api/reports/:id            | Get single report        |
| POST   | /api/reports                | Create report + images   |
| PATCH  | /api/reports/:id/status     | Update status            |
| DELETE | /api/reports/:id            | Delete report            |
| POST   | /api/ai/chat                | AI chat message          |
| GET    | /api/health                 | Health check             |

### Query params for GET /api/reports

| Param     | Values                                                     |
|-----------|------------------------------------------------------------|
| status    | new \| in-review \| resolved                               |
| issueType | pothole \| road-sign \| traffic-light \| bus-stop \| public-bin \| vandalism \| general |
| search    | text string — searches description, address, AI summary    |
| limit     | integer (default 50)                                       |
| page      | integer (default 1)                                        |

## Project Structure

```
infrastructure-reporter/
├── server/
│   ├── app.js              # Express entry point
│   ├── config/db.js        # MongoDB connection
│   ├── models/Report.js    # Mongoose schema
│   ├── routes/             # reports.js, ai.js
│   ├── controllers/        # reportController, aiController
│   ├── middleware/upload.js# Multer config
│   ├── services/aiService.js # Anthropic SDK
│   └── uploads/            # Stored images (gitignored)
└── client/
    ├── public/
    │   ├── manifest.json   # PWA manifest
    │   ├── sw.js           # Service worker
    │   └── icons/          # App icons
    └── src/
        ├── components/
        │   ├── Chat/       # AI ChatAssistant
        │   ├── Form/       # ImageUpload
        │   ├── Layout/     # Header, NavBar
        │   ├── Map/        # ReportMap (Leaflet)
        │   ├── Reports/    # ReportCard, ReportList
        │   └── UI/         # Icons, StatusBadge
        ├── pages/          # Home, Report, Reports, Detail, Dashboard
        ├── hooks/          # useGeolocation
        ├── services/api.js # Fetch wrapper
        └── utils/constants.js
```

## PWA Installation

On Chrome/Edge: look for the install icon in the address bar.  
On iOS Safari: tap Share → "Add to Home Screen".

## Notes

- Uploaded images are stored in `server/uploads/` — for production, replace Multer disk storage with S3/Cloudinary
- Location reverse-geocoding uses the free Nominatim API (OpenStreetMap)
- The AI chat uses Claude Haiku for fast, low-cost responses
- No authentication is included — add JWT middleware for production use
