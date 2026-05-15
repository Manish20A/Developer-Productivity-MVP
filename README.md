# Developer Productivity MVP 🚀

A lightweight, high-performance React application designed to help engineering teams move from raw data to actionable insights. This project was built to translate common SDLC metrics into a clear story, providing both an Individual Contributor (IC) view and an aggregated Manager view.

### 🌐 Live Demo
**[Vercel Deployment Link Will Go Here]**

---

## 🌟 Features

*   **Individual Contributor (IC) View**: Displays Lead Time, Cycle Time, Deployments, PR Throughput, and Bug Rate.
*   **Manager Summary View**: A lightweight table aggregating team metrics and providing "Health Signals" (Healthy vs. Bottleneck) for organizational leadership.
*   **AI Insight Engine**: Automatically translates raw metrics into a readable story and suggests concrete next steps for the selected developer.
*   **Glassmorphism UI**: A beautiful, modern dark-mode aesthetic built with vanilla CSS.

## 🛠️ Architecture & Trade-offs

This project was built focusing on **speed-to-market** and **frontend clarity**:
*   **Frontend**: React + Vite for a blazing-fast development experience and optimized production build.
*   **Data Handling**: Instead of standing up a heavy relational database (like PostgreSQL), the provided engineering data was mapped and exported directly into structured JSON files (`src/data/*.json`). This "Mock API" approach is perfect for an MVP, proving out the logic and user flow without unnecessary infrastructure overhead.

## 🚀 Running Locally

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to `http://localhost:5173`.
