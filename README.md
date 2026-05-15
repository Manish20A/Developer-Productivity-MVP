# 🚀 Developer Productivity MVP

An actionable developer productivity dashboard that translates raw engineering metrics (PRs, Jira, CI/CD) into meaningful insights and next steps. 

Built as part of the **Intern Assignment - Developer Productivity MVP**.

## 🌟 Key Features
- **Dual Perspective:** Specialized views for both Individual Contributors (IC) and Managers.
- **Actionable Insights:** Uses a reasoning layer to interpret metrics (Lead Time, Cycle Time, etc.) and suggest concrete improvements.
- **Modern UI:** Responsive, high-performance interface with glassmorphism design.
- **Lightweight Architecture:** Built with React + Vite using a structured JSON data store for rapid iteration and performance.

## 📊 Metrics Tracked
- **Lead Time for Changes:** PR opened to production deployment.
- **Cycle Time:** Jira issue In-Progress to Done.
- **Bug Rate:** Escaped production bugs relative to completed work.
- **Deployment Frequency:** Successful production releases.
- **PR Throughput:** Total merged pull requests.

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite
- **Styling:** Vanilla CSS (Custom Design System)
- **Icons:** Lucide React
- **Data Handling:** Custom JSON-based processing engine

## 🚀 Local Setup
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## 🧠 AI Usage Statement
This project was developed using AI as a collaborative partner. AI was used for:
- Data schema analysis and JSON generation.
- Frontend scaffolding and CSS design tokens.
- Metric calculation verification against the provided workbook.
All architectural decisions and final logic were reviewed and validated by the author.
