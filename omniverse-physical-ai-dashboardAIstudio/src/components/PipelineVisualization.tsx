import React from 'react';
import { motion } from 'motion/react';
import { pipelineStages } from '../data/mockData';
import { ArrowRight, Database, Dna, BrainCircuit, Rotate3D, Server } from 'lucide-react';
import { cn } from '../lib/utils';

const icons = {
  ingestion: Database,
  replicator: Dna,
  rl: BrainCircuit,
  transfer: Rotate3D,
  edge: Server,
};

export const PipelineVisualization = () => {
  return (
    <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-6 relative overflow-hidden">
      {/* Decorative background lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#3B82F6 1px, transparent 1px), linear-gradient(90deg, #3B82F6 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="relative">
        <h2 className="text-xs font-bold text-[#94A3B8] mb-6 flex items-center gap-2 uppercase tracking-wider">
          <BrainCircuit className="w-4 h-4 text-blue-500" />
          End-to-End Pipeline
        </h2>
        
        <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center relative z-10 w-full gap-6 md:gap-0">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute left-[10%] right-[10%] top-[24px] -mt-[1px] h-[2px] bg-[#1F2937] -z-10" />
          
          <div className="hidden md:block absolute left-[10%] right-[10%] top-[24px] -mt-[1px] h-[2px] bg-gradient-to-r from-blue-500 via-emerald-500 to-orange-500 -z-10 origin-left">
             <motion.div 
               className="w-full h-full bg-[#111827] absolute right-0 top-0 bottom-0 origin-right"
               animate={{ scaleX: [1, 0, 1] }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
             />
          </div>

          {/* Connector Line (Mobile) */}
          <div className="md:hidden absolute top-[24px] bottom-[24px] left-[24px] -ml-[1px] w-[2px] bg-[#1F2937] -z-10" />
          
          <div className="md:hidden absolute top-[24px] bottom-[24px] left-[24px] -ml-[1px] w-[2px] bg-gradient-to-b from-blue-500 via-emerald-500 to-orange-500 -z-10 origin-top">
             <motion.div 
               className="w-full h-full bg-[#111827] absolute bottom-0 left-0 right-0 origin-bottom"
               animate={{ scaleY: [1, 0, 1] }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
             />
          </div>

          {pipelineStages.map((stage, index) => {
            const Icon = icons[stage.id as keyof typeof icons] || Database;
            return (
              <div key={stage.id} className="flex flex-row md:flex-col items-center gap-4 md:gap-3 relative group md:shrink-0 md:min-w-[120px] w-full md:w-auto">
                {/* Node */}
                <motion.div 
                  className={cn(
                    "w-12 h-12 rounded flex shrink-0 items-center justify-center bg-[#0F172A] border shadow-lg transition-colors relative z-10",
                    "border-[#1F2937] group-hover:border-blue-500/50 group-hover:bg-[#1E293B]"
                  )}
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Icon className="w-5 h-5 text-slate-400 group-hover:text-blue-400 transition-colors" />
                  
                  {/* Active ping indicator for middle nodes */}
                  {index === 2 && (
                    <span className="absolute -top-1 -right-1 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                  )}
                </motion.div>
                
                {/* Label */}
                <div className="text-left md:text-center w-full md:w-auto">
                  <div className="text-[10px] font-bold text-white uppercase tracking-wider">{stage.name}</div>
                  <div className="text-[8px] uppercase font-mono text-[#94A3B8] mt-1 tracking-tighter">Stage 0{index + 1}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
