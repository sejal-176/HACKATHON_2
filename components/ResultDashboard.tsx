
import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { SymptomData, RiskAnalysis } from '../types';

interface Props {
  data: SymptomData | null;
  result: RiskAnalysis | null;
}

const ResultDashboard: React.FC<Props> = ({ data, result }) => {
  if (!data || !result) return <Navigate to="/assess" />;

  const getRiskColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'low': return { text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100', hex: '#10b981' };
      case 'medium': return { text: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100', hex: '#f59e0b' };
      case 'high': return { text: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100', hex: '#f43f5e' };
      default: return { text: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-100', hex: '#64748b' };
    }
  };

  const riskTheme = getRiskColor(result.riskLevel);

  const chartData = [
    { name: 'Risk', value: result.confidenceScore },
    { name: 'Stability', value: 100 - result.confidenceScore }
  ];

  const barData = result.contributingFactors.map(f => ({
    name: f.factor.length > 15 ? f.factor.substring(0, 15) + '...' : f.factor,
    impact: f.impact === 'High' ? 3 : f.impact === 'Medium' ? 2 : 1,
    fullName: f.factor,
    impactLabel: f.impact
  }));

  const COLORS = [riskTheme.hex, '#f8fafc'];

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-1000 py-6">
      <div className="flex flex-col md:flex-row justify-between items-start gap-6">
        <div>
          <h1 className="serif text-5xl font-bold text-slate-800">Your Health Report</h1>
          <p className="text-slate-500 mt-2 font-medium">Generated on {new Date().toLocaleDateString(undefined, { dateStyle: 'long' })}</p>
        </div>
        <div className={`px-6 py-3 rounded-2xl border-2 flex items-center gap-3 ${riskTheme.bg} ${riskTheme.border} ${riskTheme.text} shadow-sm`}>
          <div className={`w-3 h-3 rounded-full animate-pulse bg-current`}></div>
          <span className="font-bold text-lg">{result.riskLevel} Clinical Risk</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Left Column: Metrics & Summary */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-100 border border-slate-50 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-400 to-transparent opacity-30"></div>
             <h3 className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em] mb-8">Risk Index Score</h3>
             
             <div className="h-64 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={105}
                      paddingAngle={8}
                      dataKey="value"
                      startAngle={180}
                      endAngle={-180}
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-black text-slate-800 tracking-tighter">{result.confidenceScore}%</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Markers Match</span>
                </div>
             </div>
             <p className="text-xs text-slate-400 text-center italic mt-6 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                "{result.disclaimer}"
             </p>
          </div>

          <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-rose-500 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <h3 className="serif text-2xl font-bold mb-6">Expert Recommendations</h3>
            <ul className="space-y-5">
              {result.recommendations.map((rec, i) => (
                <li key={i} className="flex gap-4 group">
                  <div className="w-6 h-6 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 border border-rose-500/30 font-bold text-xs">
                    {i+1}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed font-medium group-hover:text-white transition-colors">{rec}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Deep Analysis */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-xl shadow-slate-100 border border-slate-50">
            <h2 className="serif text-3xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <svg className="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              Clinical Synthesis
            </h2>
            
            <div className="bg-slate-50/50 p-8 rounded-3xl border border-slate-100 mb-10">
              <p className="text-slate-600 leading-[1.8] text-lg font-medium italic">
                "{result.analysisSummary}"
              </p>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-slate-800 font-bold text-lg">Contributing Marker Impact</h3>
                <div className="flex gap-3 text-[10px] font-bold uppercase">
                  <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-rose-500"></div> High</span>
                  <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Mid</span>
                  <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Low</span>
                </div>
              </div>
              
              <div className="h-72 mb-10">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="name" 
                      fontSize={11} 
                      tickLine={false} 
                      axisLine={false} 
                      tick={{ fill: '#94a3b8', fontWeight: 'bold' }}
                      dy={10}
                    />
                    <YAxis hide domain={[0, 4]} />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc', radius: 12 }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const item = payload[0].payload;
                          return (
                            <div className="bg-white p-4 border border-slate-100 rounded-2xl shadow-2xl min-w-[200px] animate-in fade-in zoom-in-95">
                              <p className="font-bold text-slate-800 text-sm mb-1">{item.fullName}</p>
                              <div className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full inline-block mb-3 ${getRiskColor(item.impactLabel).bg} ${getRiskColor(item.impactLabel).text}`}>
                                {item.impactLabel} Impact
                              </div>
                              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                                This marker significantly contributes to the overall risk calculation based on clinical patterns.
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="impact" radius={[10, 10, 10, 10]} barSize={40}>
                      {barData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={getRiskColor(entry.impactLabel).hex} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {result.contributingFactors.map((factor, i) => (
                  <div key={i} className="flex flex-col p-6 rounded-[1.5rem] bg-white border-2 border-slate-50 hover:border-slate-100 hover:shadow-lg hover:shadow-slate-100 transition-all group">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-black text-slate-800 text-sm uppercase tracking-tight group-hover:text-rose-600 transition-colors">{factor.factor}</span>
                      <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg border-2 ${getRiskColor(factor.impact).bg} ${getRiskColor(factor.impact).border} ${getRiskColor(factor.impact).text}`}>
                        {factor.impact}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">{factor.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 p-10 md:p-12 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-[80px]"></div>
             <div className="relative z-10 text-center md:text-left">
                <h3 className="serif text-3xl font-bold mb-3">Understanding the data?</h3>
                <p className="text-indigo-100 font-medium max-w-sm">Nova is available 24/7 to clarify these findings and answer your health questions.</p>
             </div>
             <Link 
                to="/chat" 
                className="relative z-10 bg-white text-indigo-900 px-10 py-5 rounded-2xl font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-xl"
              >
                Talk to AI Assistant
              </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDashboard;
