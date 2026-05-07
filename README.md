<p align="center">
  <img src="./badge.svg" width="340" alt="Badge">
</p>
# 🌐 Omniverse Physical AI Pipeline- Interactive Proof Of Concept

[![Omniverse](https://img.shields.io/badge/NVIDIA-Omniverse-76B900?style=for-the-badge&logo=nvidia)](https://developer.nvidia.com/omniverse)
[![OpenUSD](https://img.shields.io/badge/OpenUSD-Framework-white?style=for-the-badge)](https://openusd.org/)
[![Isaac Sim](https://img.shields.io/badge/Isaac_Sim-Robotics-76B900?style=for-the-badge)](https://developer.nvidia.com/isaac-sim)

This repository contains the architecture, configuration, and Proof of Concept (PoC) for deploying **Physical AI (Embodied AI)** across multiple industries utilizing the NVIDIA Omniverse ecosystem. By bridging the Sim-to-Real gap, this pipeline allows AI agents to be trained in physically accurate digital twins before being safely deployed to physical edge devices.

---

## 🏗️ System Architecture

The architecture is designed as a continuous pipeline from digital asset creation to physical edge deployment.

1.  **Data Ingestion & Digital Twin (OpenUSD):** CAD models, facility scans, and kinematics are unified into Universal Scene Description (`.usd`) files and hosted on an **Omniverse Nucleus** server for real-time collaboration.
2.  **Domain Randomization (Replicator):** **Omniverse Replicator** procedurally alters lighting, textures, and object placement to generate millions of annotated synthetic frames, ensuring the AI model is robust against real-world variances.
3.  **Reinforcement Learning (Isaac Sim):** The environment is loaded into **Isaac Sim**. Using Proximal Policy Optimization (PPO), the AI agent undergoes millions of simulated episodes, governed by **PhysX 5.1** for accurate collision, gravity, and friction calculations.
4.  **Sim-to-Real Transfer (TensorRT/ONNX):** The converged neural network policy is exported as an ONNX model and optimized via **TensorRT**.
5.  **Edge Deployment:** The model is deployed to physical hardware running **Isaac ROS** (e.g., Jetson AGX Orin, IGX, or Clara Holoscan) to control the physical robot with low latency.

---

## 💻 Required Technology Stack

### Core Simulation & Frameworks
* **NVIDIA Omniverse Enterprise:** Core platform for building and operating metaverse applications.
* **OpenUSD (Universal Scene Description):** Extensible 3D framework and ecosystem for describing, composing, simulating, and collaborating.
* **NVIDIA Isaac Sim:** Scalable robotics simulation application.
* **Omniverse Replicator:** Synthetic data generation framework.
* **NVIDIA PhysX 5.1:** Advanced real-time physics engine.

### AI & Machine Learning
* **PyTorch / TensorFlow:** Deep learning frameworks for defining the RL networks.
* **Omniverse Isaac Gym:** Reinforcement learning environments for Isaac Sim.
* **TensorRT:** High-performance deep learning inference SDK.

### Edge Hardware & Middleware
* **NVIDIA Jetson AGX Orin / IGX Orin:** Industrial-grade edge AI computing.
* **NVIDIA Clara Holoscan:** AI computing platform for medical devices.
* **ROS 2 (Robot Operating System):** Middleware for robot communication and control.

### Interactive PoC UI
* **HTML5 / CSS3 / Vanilla JavaScript:** For the lightweight, zero-dependency interactive demonstration dashboard.

---

## 📂 Project Structure

A standard enterprise repository structure for this pipeline:

```text
omniverse-physical-ai/
│
├── assets/                     # 3D Assets and Digital Twins
│   ├── manufacturing/          # e.g., factory_floor.usd, robot_arm_ur10.usd
│   ├── logistics/              # e.g., warehouse_grid.usd, amr_fleet.usd
│   ├── healthcare/             # e.g., surgical_suite.usd, laparoscope.usd
│   └── agriculture/            # e.g., vineyard_scan.usd, autonomous_tractor.usd
│
├── src/                        # Source code for AI training and simulation
│   ├── envs/                   # RL Environment definitions (Isaac Gym tasks)
│   ├── models/                 # PyTorch model definitions (PPO architectures)
│   ├── replicator/             # Domain randomization scripts (synthetic data)
│   └── train.py                # Main training loop script
│
├── configs/                    # Configuration files
│   ├── hyperparams/            # RL hyperparameter tuning (YAML)
│   └── sim_params.yaml         # PhysX and Isaac Sim environment settings
│
├── deploy/                     # Edge deployment and ROS 2 nodes
│   ├── export_onnx.py          # Script to convert trained PyTorch model to ONNX
│   ├── ros2_nodes/             # C++/Python ROS2 nodes for hardware control
│   └── tensorrt_optimize.sh    # Scripts for edge inference optimization
│
├── poc_dashboard/              # Interactive Client Demonstration
│   └── omniverse_ultra_realistic_poc.html  # The generated interactive demo
│
├── requirements.txt            # Python dependencies (torch, omni.isaac.core, etc.)
└── README.md                   # Project documentation (This file)

🚀 Interactive Proof of Concept (PoC)
This repository includes a standalone, high-fidelity HTML dashboard designed to demonstrate the pipeline to stakeholders without requiring a local Omniverse installation.

Supported Industries in PoC:
Manufacturing: 6-axis robotic arm pick-and-place optimization (Reducing defect rates).

Logistics: Autonomous Mobile Robot (AMR) pathfinding (Reducing collision probabilities).

Healthcare: Surgical kinematic tracking (Reducing tool jitter for laparoscopic procedures).

Agriculture: Autonomous crop/weed visual identification (Reducing false positives).

How to Run the PoC:
Navigate to the poc_dashboard/ directory.

Open the .html in any modern web browser (Chrome, Edge, Firefox, Safari).

Select an industry tab from the top navigation menu.

Click through the Pipeline Controls sequentially (Steps 1 through 4) to watch the live simulation of the AI agent learning to interact with its physical environment.

🛡️ License & Compliance
This project assumes compliance with NVIDIA Omniverse Enterprise licensing and standard edge deployment safety regulations (e.g., ISO 10218 for industrial robots).