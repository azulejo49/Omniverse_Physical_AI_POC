# Omniverse Physical AI Dashboard

A professional, cross-industry simulation and monitoring dashboard for physical AI and robotics training. This application serves as a comprehensive control center for managing end-to-end AI pipelines, digital twin simulations, and edge deployments across various enterprise sectors.

## 🌟 Key Features

### 🏢 Multi-Industry Digital Twins
Pre-configured simulation views specifically tailored for distinct industries:
- **Smart Manufacturing:** Monitor robotic arms and automated guided vehicles (AGVs) on factory floors.
- **Autonomous Logistics:** Track fleet metrics and Autonomous Mobile Robots (AMRs) handling dynamic routing.
- **Healthcare & Surgical Robotics:** Oversee precision training for AI-assisted surgical manipulators.
- **Agri-Tech & Autonomous Farming:** Manage outdoor environment simulations for autonomous tractors and drones.

### 🔄 End-to-End Pipeline Visualization
A responsive, interactive map showing the lifecycle of Physical AI models:
1. Universal Scene Description (OpenUSD) generation
2. Synthetic Data Generation (Replicator)
3. Reinforcement Learning (Isaac Gym)
4. Hardware-in-the-loop validation
5. Edge Deployment (Jetson/Holoscan)

### 📊 Real-Time Metrics & Analytics
- Live area charts tracking **Reward & Loss** metrics during model training.
- Dynamic monitoring of **Simulation State**, physics engine status (PhysX), and inference latency.
- Visual monitoring of success rates and collision occurrences per physical episode.

### 💻 Infrastructure Monitoring
- **GPU Cluster Status:** Track real-time compute availability (e.g., up to 128x H100 arrays).
- **Nucleus Connectivity:** Direct integration status checks for NVIDIA Omniverse Nucleus.
- **Edge Deployment:** Seamless handover capabilities to transfer validated policies to edge hardware.

### 📱 Responsive Design
A fluid, modern interface fully optimized for desktop, tablet, and mobile screens. Features an animated, collapsible sidebar and responsive chart canvases.

---

## 🛠️ Tech Stack

- **Framework:** [React 18](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Bundler:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Motion (Framer Motion)](https://motion.dev/)
- **Data Visualization:** [Recharts](https://recharts.org/)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js (v18 or higher) and npm installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/omniverse-physical-ai.git
   cd omniverse-physical-ai
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the provided local URL (typically `http://localhost:3000`).

---

## 📂 Project Structure

```text
├── src/
│   ├── components/         # Reusable UI components and specific dashboards
│   │   ├── DashboardOverview.tsx    # Main overview screen
│   │   ├── IndustryView.tsx         # Dedicated simulated industry views
│   │   ├── PipelineVisualization.tsx# End-to-end pipeline tracker
│   │   └── ChartWrapper.tsx         # Responsive container for Recharts
│   ├── data/               # Mock data, constants, and industry config
│   ├── lib/                # Utility functions (e.g., tailwind merge)
│   ├── App.tsx             # Main application entry point and layout
│   ├── index.css           # Global stylesheets and Tailwind config
│   └── main.tsx            # React DOM root setup
├── package.json            # Project dependencies and scripts
└── vite.config.ts          # Vite bundler configuration
```

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

*Disclaimer: This project is a demonstration mockup. It is not officially affiliated with or endorsed by NVIDIA Corporation.*
