# Developer Productivity MVP

This project is an Interactive IC and Manager Dashboard designed to help engineering teams understand their delivery health. It translates raw developer metrics into actionable AI-driven stories and clear next steps.

## 🚀 Live Demo & Links
*   **Production Vercel URL:** [https://developer-productivity-mvp.vercel.app/](https://developer-productivity-mvp.vercel.app/)
*   **Preview Vercel URL:** [https://developer-productivity-mvp-ecru.vercel.app/](https://developer-productivity-mvp-ecru.vercel.app/)
*   **GitHub Repository:** [Manish20A/Developer-Productivity-MVP](https://github.com/Manish20A/Developer-Productivity-MVP/tree/main)
## 🌟 Features
*   **Dual Views:** Switch seamlessly between an Individual Contributor (IC) deep-dive and a high-level Manager Organization Summary.
*   **Core Metrics Tracked:** 
    *   Lead Time for Changes
    *   Cycle Time
    *   Deployment Frequency
    *   Bug Rate
    *   PR Throughput
*   **AI Insight Engine:** Evaluates the selected metrics to provide a context-aware narrative and concrete next steps.
*   **Aesthetic UI:** Designed with a modern, glassmorphism dark-mode theme for maximum visual impact.

## 🛠️ Technology Stack
*   **Frontend:** React.js powered by Vite.
*   **Styling:** Vanilla CSS utilizing custom gradients, variables, and modern animations.
*   **Data Handling:** Lightweight Mock API using static JSON data parsed directly from the engineering data source for maximum performance and simplicity.

## 💻 Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Manish20A/Developer-Productivity-MVP.git
   cd Developer-Productivity-MVP
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📈 Metric Definitions used
*   **Lead Time:** Average days from PR opened to successful production deployment.
*   **Cycle Time:** Average days from issue moved to 'In Progress' to 'Done'.
*   **Bug Rate:** Escaped production bugs found divided by completed issues.
*   **Deployments:** Count of successful production deployments.
*   **PR Throughput:** Count of merged pull requests.
