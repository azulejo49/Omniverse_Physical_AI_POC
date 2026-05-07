export const industries = [
  {
    id: "manufacturing",
    name: "Smart Manufacturing",
    description: "Training robotic arms and AGVs within a millimeter-accurate digital twin.",
    icon: "Factory",
    status: "training",
    metrics: {
      episodes: "2.4M",
      defectReduction: "94%",
      downtimeSaved: "120h",
    },
    colorClasses: { text: "text-blue-400", bg: "bg-blue-500/10" },
  },
  {
    id: "logistics",
    name: "Autonomous Logistics",
    description: "Simulating massive fulfillment centers to train fleets of AMRs.",
    icon: "Warehouse",
    status: "deployed",
    metrics: {
      episodes: "5.1M",
      throughputOpt: "+22%",
      collisionsAvoided: "142k",
    },
    colorClasses: { text: "text-orange-400", bg: "bg-orange-500/10" },
  },
  {
    id: "healthcare",
    name: "Healthcare Robotics",
    description: "Risk-free virtual OR for AI-assisted surgical manipulators.",
    icon: "Stethoscope",
    status: "simulating",
    metrics: {
      episodes: "800k",
      anatomicalVars: "1.2M",
      precision: "99.9%",
    },
    colorClasses: { text: "text-emerald-400", bg: "bg-emerald-500/10" },
  },
  {
    id: "agriculture",
    name: "Agri-Tech & Farming",
    description: "Dynamic outdoor simulation for autonomous tractors and drones.",
    icon: "Tractor",
    status: "data_ingestion",
    metrics: {
      episodes: "1.2M",
      terrainTested: "450km²",
      weatherRobustness: "98%",
    },
    colorClasses: { text: "text-amber-400", bg: "bg-amber-500/10" },
  },
];

export const pipelineStages = [
  { id: "ingestion", name: "Data Ingestion (OpenUSD)" },
  { id: "replicator", name: "Domain Randomization" },
  { id: "rl", name: "Reinforcement Learning" },
  { id: "transfer", name: "Sim-to-Real Transfer" },
  { id: "edge", name: "Edge Deployment" },
];

export const trainingChartData = [
  { name: 'Ep 100k', reward: 12, loss: 45 },
  { name: 'Ep 200k', reward: 28, loss: 38 },
  { name: 'Ep 300k', reward: 45, loss: 25 },
  { name: 'Ep 400k', reward: 68, loss: 18 },
  { name: 'Ep 500k', reward: 89, loss: 12 },
  { name: 'Ep 600k', reward: 95, loss: 8 },
  { name: 'Ep 700k', reward: 98, loss: 5 },
];
