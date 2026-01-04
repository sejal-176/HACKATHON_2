
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Header from './components/Header';
import AssessmentForm from './components/AssessmentForm';
import ResultDashboard from './components/ResultDashboard';
import InformationCenter from './components/InformationCenter';
import HealthCompanion from './components/HealthCompanion';
import AuthPage from './components/AuthPage';
import PatientHistory from './components/PatientHistory';
import { SymptomData, RiskAnalysis, User, StoredAssessment } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [assessmentData, setAssessmentData] = useState<SymptomData | null>(null);
  const [analysisResult, setAnalysisResult] = useState<RiskAnalysis | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('nova_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('nova_user');
    setUser(null);
  };

  const saveToHistory = (data: SymptomData, result: RiskAnalysis) => {
    if (!user) return;
    const historyKey = `nova_history_${user.id}`;
    const existingHistory = JSON.parse(localStorage.getItem(historyKey) || '[]');
    const newEntry: StoredAssessment = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      data,
      result
    };
    localStorage.setItem(historyKey, JSON.stringify([newEntry, ...existingHistory]));
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-rose-100 selection:text-rose-900">
        <Header user={user} onLogout={handleLogout} />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/auth" element={<AuthPage onLogin={setUser} />} />
            <Route 
              path="/assess" 
              element={
                <AssessmentForm 
                  onComplete={(data, result) => {
                    setAssessmentData(data);
                    setAnalysisResult(result);
                    saveToHistory(data, result);
                  }} 
                />
              } 
            />
            <Route 
              path="/results" 
              element={
                <ResultDashboard 
                  data={assessmentData} 
                  result={analysisResult} 
                />
              } 
            />
            <Route path="/history" element={user ? <PatientHistory user={user} onView={(d, r) => {
              setAssessmentData(d);
              setAnalysisResult(r);
            }} /> : <Navigate to="/auth" />} />
            <Route path="/info" element={<InformationCenter />} />
            <Route path="/chat" element={<HealthCompanion />} />
          </Routes>
        </main>
        <footer className="bg-white border-t py-8 text-center text-slate-400 text-sm">
          <div className="max-w-4xl mx-auto px-4 space-y-2">
            <p className="font-semibold text-slate-500">Nova Health Companion</p>
            <p>Empowering women through AI-driven insights and education.</p>
            <p className="pt-4 text-xs">© 2024 Nova. For educational purposes only. Not a substitute for professional medical advice.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

const Home: React.FC<{ user: User | null }> = ({ user }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-20 py-12">
      <section className="text-center space-y-8 animate-fade-in-up">
        <div className="inline-block px-4 py-1.5 bg-rose-50 text-rose-600 rounded-full text-xs font-black uppercase tracking-widest mb-4">
          Clinical-Grade AI Assessment
        </div>
        <h1 className="serif text-6xl md:text-7xl text-slate-900 leading-[1.1] tracking-tight">
          {user ? `Welcome back, ${user.name.split(' ')[0]}` : 'Understand Your Body,'} <br />
          <span className="italic bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-rose-600">Empower Your Health.</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
          Nova combines advanced hormonal research with AI to help you identify PCOS risks and take control of your wellness journey.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6">
          <Link 
            to="/assess" 
            className="bg-slate-900 hover:bg-slate-800 text-white px-10 py-5 rounded-[1.25rem] font-bold transition-all shadow-2xl shadow-slate-200 active:scale-95 flex items-center justify-center gap-3"
          >
            Start New Assessment
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </Link>
          <Link 
            to="/info" 
            className="bg-white border-2 border-slate-100 hover:border-rose-200 text-slate-700 px-10 py-5 rounded-[1.25rem] font-bold transition-all flex items-center justify-center gap-3"
          >
            Explore the Hub
          </Link>
        </div>
      </section>

      <div className="grid md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={<svg className="w-7 h-7 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          title="Nuanced Tracking"
          desc="Sophisticated analysis of clinical markers from cycle length to metabolic changes."
          bgColor="bg-rose-50"
        />
        <FeatureCard 
          icon={<svg className="w-7 h-7 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
          title="Deep AI Insights"
          desc="Powered by Gemini 3 to provide clinical-style synthesis of your unique symptoms."
          bgColor="bg-indigo-50"
        />
        <FeatureCard 
          icon={<svg className="w-7 h-7 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>}
          title="Secure History"
          desc="Monitor your risk profile over time with securely stored patient history logs."
          bgColor="bg-emerald-50"
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc, bgColor }: { icon: any, title: string, desc: string, bgColor: string }) => (
  <div className="group bg-white p-10 rounded-[2.5rem] border border-slate-50 shadow-sm hover:shadow-2xl hover:shadow-slate-100 transition-all duration-500 hover:-translate-y-2">
    <div className={`w-14 h-14 ${bgColor} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4 text-slate-800">{title}</h3>
    <p className="text-slate-500 leading-relaxed font-medium">{desc}</p>
  </div>
);

export default App;
