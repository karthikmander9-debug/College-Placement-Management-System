"use client";

import { BrainCircuit, Zap, Target, TrendingUp, AlertTriangle } from "lucide-react";
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from "recharts";

const skillGapData = [
  { subject: 'React/Next.js', A: 85, fullMark: 100 },
  { subject: 'System Design', A: 65, fullMark: 100 },
  { subject: 'DSA', A: 90, fullMark: 100 },
  { subject: 'Cloud (AWS)', A: 45, fullMark: 100 },
  { subject: 'Databases', A: 75, fullMark: 100 },
  { subject: 'Soft Skills', A: 80, fullMark: 100 },
];

export default function AIInsightsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400 mb-2 flex items-center gap-3">
            <BrainCircuit size={32} className="text-blue-500" />
            AI Placement Insights
          </h1>
          <p className="text-slate-400">Predictive analytics and skill gap analysis powered by AI.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Placement Probability */}
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full"></div>
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Target size={20} className="text-blue-400" />
            Batch Placement Probability
          </h3>
          
          <div className="flex items-center justify-center py-4">
            <div className="relative w-48 h-48 rounded-full border-8 border-slate-800 flex items-center justify-center">
              <svg className="absolute top-0 left-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="46" fill="transparent" stroke="#3b82f6" strokeWidth="8" strokeDasharray="289" strokeDashoffset="43" className="transition-all duration-1000" strokeLinecap="round" />
              </svg>
              <div className="text-center">
                <span className="text-4xl font-bold text-white">85%</span>
                <p className="text-xs text-blue-400 mt-1">Predicted Rate</p>
              </div>
            </div>
          </div>
          <p className="text-sm text-slate-400 text-center mt-4">
            Based on current interview trends and historical data, the 2026 batch is projected to hit 85% placement within 3 months.
          </p>
        </div>

        {/* Skill Gap Radar */}
        <div className="glass-panel p-6 rounded-2xl lg:col-span-2">
          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <Zap size={20} className="text-violet-400" />
            Skill Gap Analysis
          </h3>
          <p className="text-sm text-slate-400 mb-6">Comparison between current student skills vs. industry requirements.</p>
          
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillGapData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Student Average" dataKey="A" stroke="#8b5cf6" strokeWidth={2} fill="#8b5cf6" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="glass-panel p-6 rounded-2xl">
        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
          <TrendingUp size={20} className="text-emerald-400" />
          Actionable Recommendations
        </h3>
        
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl flex gap-4">
            <div className="mt-1">
              <AlertTriangle size={20} className="text-amber-400" />
            </div>
            <div>
              <h4 className="font-semibold text-white">Cloud Computing Deficit</h4>
              <p className="text-sm text-slate-400 mt-1">Only 15% of students have AWS/Azure skills, but 40% of open roles require them. Consider organizing a Cloud Computing bootcamp.</p>
            </div>
          </div>
          
          <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl flex gap-4">
            <div className="mt-1">
              <BrainCircuit size={20} className="text-blue-400" />
            </div>
            <div>
              <h4 className="font-semibold text-white">High Match: Systems Engineering</h4>
              <p className="text-sm text-slate-400 mt-1">24 students have a &gt;90% match for the incoming 'Cisco Systems' roles. Automatically notify them to update their resumes.</p>
              <button className="mt-3 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
                Send Notifications →
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
