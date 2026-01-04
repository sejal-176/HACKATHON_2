
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, StoredAssessment, SymptomData, RiskAnalysis } from '../types';

interface Props {
  user: User;
  onView: (data: SymptomData, result: RiskAnalysis) => void;
}

const PatientHistory: React.FC<Props> = ({ user, onView }) => {
  const [history, setHistory] = useState<StoredAssessment[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedHistory = localStorage.getItem(`nova_history_${user.id}`);
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, [user.id]);

  const handleView = (item: StoredAssessment) => {
    onView(item.data, item.result);
    navigate('/results');
  };

  const getRiskBadge = (level: string) => {
    const colors = {
      Low: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      Medium: 'bg-amber-50 text-amber-600 border-amber-100',
      High: 'bg-rose-50 text-rose-600 border-rose-100'
    };
    return colors[level as keyof typeof colors] || 'bg-slate-50';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="serif text-4xl text-slate-800">Your History</h1>
          <p className="text-slate-500 mt-2">Track your progress and review past AI assessments.</p>
        </div>
        <button 
          onClick={() => navigate('/assess')}
          className="bg-rose-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-rose-600 transition-all shadow-lg shadow-rose-100"
        >
          New Assessment
        </button>
      </div>

      {history.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-100 text-center space-y-4">
          <div className="text-5xl">📋</div>
          <h3 className="text-xl font-bold text-slate-800">No assessments found</h3>
          <p className="text-slate-500 max-w-xs mx-auto text-sm">You haven't completed any PCOS risk assessments yet. Your results will appear here once saved.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {history.map((item) => (
            <div 
              key={item.id}
              className="group bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg ${getRiskBadge(item.result.riskLevel)}`}>
                  {item.result.riskLevel[0]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">PCOS Risk: {item.result.riskLevel}</h4>
                  <p className="text-xs text-slate-400">
                    {new Date(item.date).toLocaleDateString(undefined, { 
                      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-700">{item.result.confidenceScore}% Certainty</p>
                  <p className="text-[10px] text-slate-400">Analysis completed</p>
                </div>
                <button 
                  onClick={() => handleView(item)}
                  className="bg-slate-50 text-slate-600 hover:bg-rose-50 hover:text-rose-600 px-5 py-2.5 rounded-xl text-sm font-bold transition-all border border-transparent hover:border-rose-100"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientHistory;
