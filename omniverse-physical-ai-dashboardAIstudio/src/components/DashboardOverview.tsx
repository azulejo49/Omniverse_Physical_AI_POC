import React from 'react';
import { PipelineVisualization } from './PipelineVisualization';
import { industries } from '../data/mockData';
import { Factory, Warehouse, Stethoscope, Tractor, ArrowUpRight, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { trainingChartData } from '../data/mockData';
import { ChartWrapper } from './ChartWrapper';

const iconMap = {
  Factory,
  Warehouse,
  Stethoscope,
  Tractor,
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/60 backdrop-blur-md border border-white/10 p-2 rounded flex flex-col gap-1 max-w-[150px]">
        <div className="text-[9px] text-[#94A3B8] font-mono">{label}</div>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex justify-between items-center text-[10px] font-bold font-mono">
            <span style={{ color: entry.color }} className="uppercase">{entry.name}</span>
            <span className="text-white">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const DashboardOverview = () => {

  return (
    <div className="space-y-4">
      <PipelineVisualization />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Industry Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {industries.map((ind, i) => {
            const Icon = iconMap[ind.icon as keyof typeof iconMap] || Factory;
            return (
              <motion.div
                key={ind.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.2 }}
                className="bg-[#111827] border border-[#1F2937] rounded-lg p-4 hover:border-slate-600 transition-colors group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className={cn("p-2 rounded mix-blend-lighten border border-white/5 bg-black/20", ind.colorClasses.text)}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] font-mono px-2 py-1 rounded bg-[#0F172A] border border-[#1F2937] text-[#94A3B8] uppercase font-bold">
                    <span className={cn(
                      "w-1.5 h-1.5 rounded-full inline-block",
                      ind.status === 'training' ? "bg-blue-500 animate-pulse" :
                      ind.status === 'deployed' ? "bg-emerald-500" :
                      ind.status === 'simulating' ? "bg-amber-500" : "bg-slate-500"
                    )} />
                    {ind.status}
                  </div>
                </div>
                
                <h3 className="text-sm font-bold text-white mb-1 tracking-wider uppercase">{ind.name}</h3>
                <p className="text-xs text-[#94A3B8] mb-4 line-clamp-2 leading-relaxed">{ind.description}</p>
                
                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#1F2937]">
                  {Object.entries(ind.metrics).slice(0, 2).map(([key, value]) => (
                    <div key={key}>
                      <div className="text-[9px] font-bold uppercase font-sans tracking-wider text-[#94A3B8] mb-0.5">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className="text-sm font-mono font-bold text-white">{value}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Global RL Metrics */}
        <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-[#94A3B8] uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-500" />
              Global RL Progress
            </h3>
          </div>
          
          <div className="w-full h-[200px]">
            <ChartWrapper>
               {(width, height) => (
                <AreaChart width={width} height={height} data={trainingChartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorReward" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} tickLine={false} axisLine={false} tick={{fontFamily: 'monospace'}} />
                  <YAxis stroke="#94A3B8" fontSize={9} tickLine={false} axisLine={false} tick={{fontFamily: 'monospace'}} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="reward" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorReward)" />
                  <Area type="monotone" dataKey="loss" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorLoss)" />
                </AreaChart>
               )}
            </ChartWrapper>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-black/20 p-3 rounded border border-white/5">
              <div className="text-[9px] uppercase font-bold text-[#94A3B8] mb-1">Avg Reward</div>
              <div className="text-sm font-mono font-bold text-blue-400 flex items-center gap-1">
                +89.2 <ArrowUpRight className="w-3 h-3 text-blue-500" />
              </div>
            </div>
            <div className="bg-black/20 p-3 rounded border border-white/5">
              <div className="text-[9px] uppercase font-bold text-[#94A3B8] mb-1">Total Frames</div>
              <div className="text-sm font-mono font-bold text-white">14.2B</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
