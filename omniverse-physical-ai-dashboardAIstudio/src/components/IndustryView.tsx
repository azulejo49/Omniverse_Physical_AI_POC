import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RotateCcw, Crosshair, Box, Cpu, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { ChartWrapper } from './ChartWrapper';

const generateEnvMetrics = () => {
  return Array.from({ length: 20 }).map((_, i) => ({
    time: i,
    successRate: 50 + Math.random() * 40 + (i * 2), // Trending up
    collisions: Math.max(0, 20 - i - Math.random() * 5), // Trending down
  }));
};

export const IndustryView = ({ industry }: { industry: any }) => {
  const data = React.useMemo(() => generateEnvMetrics(), [industry.id]);
  const [isPlaying, setIsPlaying] = useState(true);

  const colorName = industry.colorClasses.text.split('-')[1]; // e.g., 'blue', 'orange'

  const renderSimulation = () => {
    switch (industry.id) {
      case 'manufacturing':
        return (
          <div className="w-48 h-48 transform perspective-[1000px] rotateX-[60deg] flex items-center justify-center relative">
            <div className="w-24 h-24 border border-blue-500/50 relative flex items-center justify-center bg-blue-900/10 backdrop-blur-sm">
              <motion.div 
                className="absolute origin-bottom flex flex-col items-center"
                animate={isPlaying ? { 
                  rotateZ: [-20, 20, -20],
                } : {}}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-4 h-16 bg-slate-700 border border-slate-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]"></div>
                <motion.div 
                  className="w-3 h-12 bg-slate-600 border border-slate-400 origin-top"
                  animate={isPlaying ? { rotateX: [0, -45, 0] } : {}}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
              <div className="absolute bottom-0 w-16 h-2 bg-slate-800 rounded-lg"></div>
            </div>
            {/* Conveyor belt */}
            <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-32 h-8 border border-slate-600 bg-slate-800/50 overflow-hidden flex items-center">
              <motion.div 
                className="w-full flex gap-4"
                animate={isPlaying ? { x: [-32, 0] } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-4 h-4 bg-orange-400"></div>
                <div className="w-4 h-4 bg-orange-400"></div>
                <div className="w-4 h-4 bg-orange-400"></div>
                <div className="w-4 h-4 bg-orange-400"></div>
              </motion.div>
            </div>
          </div>
        );
      case 'logistics':
        return (
          <div className="w-64 h-64 transform perspective-[1000px] rotateX-[60deg] rotateZ-[30deg] relative">
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-2">
              {Array.from({length: 16}).map((_, i) => (
                <div key={i} className="border border-orange-500/20 bg-orange-900/10 flex items-center justify-center relative">
                   {i % 3 === 0 && (
                     <div className="w-6 h-8 bg-slate-800 border border-slate-600 block shadow-xl absolute bottom-0 transform preserve-3d" style={{ transform: 'translateZ(10px) rotateX(-90deg)' }}></div>
                   )}
                </div>
              ))}
            </div>
            {/* AMR Robot */}
            <motion.div 
              className="absolute w-6 h-6 bg-orange-500 rounded shadow-[0_0_15px_rgba(249,115,22,0.5)] z-10 flex items-center justify-center"
              initial={{ x: 0, y: 0 }}
              animate={isPlaying ? {
                x: [0, 100, 100, 0, 0],
                y: [0, 0, 100, 100, 0]
              } : {}}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-1/2 h-1/2 bg-white/20 rounded-full animate-ping"></div>
            </motion.div>
          </div>
        );
      case 'healthcare':
        return (
          <div className="w-48 h-48 transform perspective-[1000px] rotateX-[60deg] flex items-center justify-center relative">
             <div className="w-32 h-32 rounded-full border border-emerald-500/50 bg-emerald-900/10 flex items-center justify-center relative">
                {/* Central point - patient */}
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 animate-pulse"></div>
                
                {/* Robotic Arms */}
                {[0, 120, 240].map((deg, i) => (
                  <motion.div 
                    key={i}
                    className="absolute origin-bottom w-1 bg-slate-400 h-24 bottom-1/2 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                    style={{ rotate: `${deg}deg`, transformOrigin: 'bottom' }}
                    animate={isPlaying ? {
                      rotateX: [20, 40, 20],
                      height: [96, 80, 96]
                    } : {}}
                    transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
                  />
                ))}
             </div>
          </div>
        );
      case 'agriculture':
        return (
          <div className="w-64 h-64 transform perspective-[1000px] rotateX-[60deg] flex items-center justify-center relative overflow-hidden">
             {/* Field */}
             <motion.div 
                className="absolute w-[200%] h-[200%] bg-amber-900/20 border border-amber-500/20 flex flex-col justify-around"
                animate={isPlaying ? { y: [0, 50] } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
             >
               {Array.from({length: 20}).map((_, i) => (
                 <div key={i} className="w-full h-px bg-amber-500/30"></div>
               ))}
             </motion.div>

             {/* Tractor */}
             <div className="w-12 h-16 bg-amber-500 relative z-10 rounded border border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.4)] flex flex-col">
                <div className="w-8 h-8 bg-slate-800 mx-auto mt-2 rounded-sm border border-slate-600"></div>
                {/* Wheels */}
                <div className="absolute -left-2 top-2 w-2 h-4 bg-black rounded"></div>
                <div className="absolute -right-2 top-2 w-2 h-4 bg-black rounded"></div>
                <div className="absolute -left-3 bottom-1 w-3 h-6 bg-black rounded"></div>
                <div className="absolute -right-3 bottom-1 w-3 h-6 bg-black rounded"></div>
             </div>
             
             {/* Spray/Process effect */}
             <motion.div 
               className="absolute w-24 h-8 bg-gradient-to-t from-blue-400/0 to-blue-400/40 bottom-1/4 z-0 blur-sm"
               animate={isPlaying ? { opacity: [0.5, 1, 0.5], scaleX: [1, 1.2, 1] } : {}}
               transition={{ duration: 1, repeat: Infinity }}
             />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.entries(industry.metrics).map(([key, value], i) => (
          <div key={key} className="bg-[#111827] border border-[#1F2937] rounded p-3">
             <div className="text-[9px] uppercase font-bold text-[#94A3B8] mb-1 tracking-wider">
                {key.replace(/([A-Z])/g, ' $1').trim()}
             </div>
             <div className="text-lg font-mono font-bold text-white">{value as React.ReactNode}</div>
          </div>
        ))}
        <div className="bg-[#111827] border border-[#1F2937] rounded p-3 flex items-center justify-between">
            <div>
              <div className="text-[9px] uppercase font-bold text-[#94A3B8] mb-1 tracking-wider">System Status</div>
              <div className="text-[10px] text-green-500 font-bold uppercase flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3" /> Online
              </div>
            </div>
            <Cpu className="w-6 h-6 text-slate-700/50" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[500px]">
        {/* Simulation Viewer (Mock) */}
        <div className="lg:col-span-2 bg-[#111827] border border-[#1F2937] rounded flex flex-col relative group overflow-hidden">
          {/* Top Bar */}
          <div className="h-10 border-b border-[#1F2937] flex items-center justify-between px-3 bg-[#0F172A]">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-slate-500'}`} />
                <span className="text-[9px] font-bold font-mono text-[#94A3B8]">{isPlaying ? 'REC' : 'PAUSED'}</span>
              </div>
              <div className="h-3 w-px bg-[#1F2937]" />
              <span className="text-[9px] font-bold font-mono text-[#94A3B8]">FPS: <span className="text-white">{isPlaying ? '60.2' : '0.0'}</span></span>
              <span className="text-[9px] font-bold font-mono text-[#94A3B8]">PHYSX: <span className="text-emerald-400">ACTIVE</span></span>
            </div>
            
            <div className="flex bg-black/20 p-0.5 rounded border border-white/5">
              <button onClick={() => setIsPlaying(true)} className={`p-1 hover:bg-slate-800 rounded transition-colors ${isPlaying ? 'text-white bg-slate-800' : 'text-slate-500'}`}>
                <Play className="w-3 h-3" />
              </button>
              <button onClick={() => setIsPlaying(false)} className={`p-1 hover:bg-slate-800 rounded transition-colors ${!isPlaying ? 'text-white bg-slate-800' : 'text-slate-500'}`}>
                <Pause className="w-3 h-3" />
              </button>
              <button onClick={() => setIsPlaying(true)} className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-white transition-colors">
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          </div>
          
          {/* Viewport content */}
          <div className="flex-1 relative bg-[#020617] overflow-hidden flex items-center justify-center">
             {/* Grid floor */}
             <div className="absolute inset-0 z-0 opacity-20" style={{
                backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)',
                backgroundSize: '24px 24px'
             }} />
             
             {/* Crosshair */}
             <Crosshair className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-white/5 z-0" />
             
             {renderSimulation()}
             
             {/* Overlay Info */}
             <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md border border-white/10 p-2.5 rounded flex flex-col gap-1.5 z-20">
               <div className="text-[9px] text-[#94A3B8] font-mono">SCENE: {industry.id}_sim_01.usd</div>
               <div className="text-[10px] text-white font-bold uppercase tracking-wider">PHYSICAL AGENT: UR10_04</div>
               <div className="flex gap-4 mt-1">
                 <div className="flex flex-col">
                   <span className="text-[8px] text-blue-400 uppercase font-bold">Joint Velo</span>
                   <span className="text-[10px] font-mono text-white">{isPlaying ? '0.82 rad/s' : '0.00 rad/s'}</span>
                 </div>
                 <div className="flex flex-col">
                   <span className="text-[8px] text-blue-400 uppercase font-bold">Torque</span>
                   <span className="text-[10px] font-mono text-white">{isPlaying ? '12.5 Nm' : '0.0 Nm'}</span>
                 </div>
               </div>
             </div>
             
             <div className="absolute bottom-3 right-3 text-[9px] text-white/40 font-mono text-right leading-tight">
               RENDER: RTX REAL-TIME PATH TRACING<br/>
               SAMPLING: 256 SPP | DLSS 3.5 ON
             </div>
          </div>
        </div>

        {/* Real-time Charts sidebar */}
        <div className="bg-[#111827] border border-[#1F2937] rounded flex flex-col overflow-hidden">
          <div className="h-10 border-b border-[#1F2937] flex items-center px-3 bg-[#0F172A]">
             <span className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-widest">Environment Metrics</span>
          </div>
          
          <div className="flex-1 p-3 flex flex-col gap-4">
            <div className="bg-black/20 border border-white/5 rounded p-2 flex flex-col">
              <h4 className="text-[9px] font-bold text-[#94A3B8] uppercase mb-2 shrink-0">Success Rate (%)</h4>
              <div className="w-full h-[120px]">
                <ChartWrapper>
                  {(width, height) => (
                    <AreaChart width={width} height={height} data={data}>
                       <defs>
                        <linearGradient id="colorSuccess" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="2 2" stroke="#1F2937" vertical={false} />
                      <XAxis dataKey="time" hide />
                      <Area type="stepAfter" dataKey="successRate" stroke="#3B82F6" strokeWidth={1.5} fillOpacity={1} fill="url(#colorSuccess)" isAnimationActive={isPlaying} />
                      <Tooltip contentStyle={{ backgroundColor: '#020617', border: '1px solid #1F2937', fontSize: '10px', fontFamily: 'monospace' }} />
                    </AreaChart>
                  )}
                </ChartWrapper>
              </div>
            </div>
            
            <div className="bg-black/20 border border-white/5 rounded p-2 flex flex-col">
              <h4 className="text-[9px] font-bold text-[#94A3B8] uppercase mb-2 shrink-0">Collisions / Episode</h4>
              <div className="w-full h-[120px]">
                <ChartWrapper>
                   {(width, height) => (
                    <AreaChart width={width} height={height} data={data}>
                       <defs>
                        <linearGradient id="colorCollision" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="2 2" stroke="#1F2937" vertical={false} />
                      <XAxis dataKey="time" hide />
                      <Area type="monotone" dataKey="collisions" stroke="#EF4444" strokeWidth={1.5} fillOpacity={1} fill="url(#colorCollision)" isAnimationActive={isPlaying} />
                      <Tooltip contentStyle={{ backgroundColor: '#020617', border: '1px solid #1F2937', fontSize: '10px', fontFamily: 'monospace' }} />
                    </AreaChart>
                   )}
                </ChartWrapper>
              </div>
            </div>
            
            <div className="p-2 pt-0 mt-2">
               <button className="w-full border border-blue-500/50 text-blue-400 text-[10px] py-1.5 rounded font-bold uppercase tracking-widest hover:bg-blue-600/20 transition-colors">Export Simulation Log</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
