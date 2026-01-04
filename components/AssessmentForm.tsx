
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SymptomData, RiskAnalysis } from '../types';
import { analyzePCOSRisk } from '../services/geminiService';

interface Props {
  onComplete: (data: SymptomData, result: RiskAnalysis) => void;
}

const AssessmentForm: React.FC<Props> = ({ onComplete }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<SymptomData>({
    age: 25,
    weight: 65,
    height: 165,
    cycleLength: 28,
    regularity: 'regular',
    weightGain: false,
    hirsutism: false,
    acne: false,
    hairLoss: false,
    skinDarkening: false,
    fastFood: 'occasionally',
    exercise: 'moderate',
  });

  const handleInputChange = (field: keyof SymptomData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await analyzePCOSRisk(formData);
      onComplete(formData, result);
      navigate('/results');
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Something went wrong with the AI analysis. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto py-32 text-center space-y-8 animate-in fade-in zoom-in-95 duration-700">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-rose-200 blur-2xl opacity-50 animate-pulse"></div>
          <div className="relative animate-spin rounded-full h-24 w-24 border-[6px] border-slate-100 border-t-rose-500 shadow-xl"></div>
        </div>
        <div className="space-y-4">
          <h2 className="serif text-4xl font-bold text-slate-800">Reviewing Your Markers...</h2>
          <p className="text-slate-500 max-w-md mx-auto leading-relaxed">Nova's AI is analyzing your symptoms against clinical benchmarks to provide a nuanced risk profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-50 relative overflow-hidden">
      {/* Decorative background flare */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-rose-50 rounded-full -mr-20 -mt-20 blur-3xl opacity-50"></div>

      <div className="relative z-10 mb-12">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-rose-500 flex items-center justify-center text-white text-xs font-bold">
               {step}
             </div>
             <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Step {step} of 3</span>
          </div>
          <div className="h-1.5 w-48 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-rose-500 transition-all duration-500 ease-out" 
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>
        <h2 className="serif text-4xl font-bold text-slate-800">Wellness Assessment</h2>
        <p className="text-slate-500 mt-2 font-medium">Please provide accurate information for the best clinical estimation.</p>
      </div>

      <form onSubmit={handleSubmit} className="relative z-10 space-y-12">
        {step === 1 && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { label: 'Current Age', field: 'age', unit: 'years' },
                { label: 'Weight', field: 'weight', unit: 'kg' },
                { label: 'Height', field: 'height', unit: 'cm' },
                { label: 'Avg Cycle', field: 'cycleLength', unit: 'days' },
              ].map(item => (
                <div key={item.field} className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 ml-1">{item.label}</label>
                  <div className="relative group">
                    <input 
                      type="number" 
                      // Fixed type error by asserting that the field is one of the numeric properties
                      value={formData[item.field as 'age' | 'weight' | 'height' | 'cycleLength']} 
                      onChange={(e) => handleInputChange(item.field as any, parseInt(e.target.value))}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-rose-50 focus:border-rose-300 outline-none transition-all pr-16"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-300 uppercase">{item.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 ml-1">Menstrual Cycle Consistency</label>
              <div className="grid grid-cols-2 gap-4">
                {['regular', 'irregular'].map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleInputChange('regularity', type)}
                    className={`p-5 rounded-2xl border-2 transition-all group relative overflow-hidden ${
                      formData.regularity === type 
                      ? 'bg-rose-500 border-rose-500 text-white shadow-xl shadow-rose-100 scale-[1.02]' 
                      : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <span className="relative z-10 font-bold capitalize">{type}</span>
                    {formData.regularity === type && <div className="absolute inset-0 bg-white/10 opacity-50 blur-xl"></div>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
             <div className="grid grid-cols-1 gap-4">
              {[
                { id: 'weightGain', label: 'Sudden Weight Gain', desc: 'Unexplained weight changes recently' },
                { id: 'hirsutism', label: 'Excess Body/Facial Hair', desc: 'Noticeable changes in hair growth patterns' },
                { id: 'acne', label: 'Persistent Adult Acne', desc: 'Stubborn hormonal acne on jawline or back' },
                { id: 'hairLoss', label: 'Scalp Hair Thinning', desc: 'Reduction in hair volume or male-pattern baldness' },
                { id: 'skinDarkening', label: 'Skin Darkening (Acanthosis)', desc: 'Velvety dark patches on neck or armpits' },
              ].map(symptom => (
                <button
                  key={symptom.id}
                  type="button"
                  onClick={() => handleInputChange(symptom.id as any, !formData[symptom.id as keyof SymptomData])}
                  className={`flex items-center gap-5 p-6 rounded-[1.5rem] border-2 text-left transition-all ${
                    formData[symptom.id as keyof SymptomData] === true
                    ? 'bg-rose-50 border-rose-500 shadow-sm'
                    : 'bg-slate-50/50 border-slate-100 hover:border-slate-300'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border-2 transition-all ${
                    formData[symptom.id as keyof SymptomData] === true
                    ? 'bg-rose-500 border-rose-500 text-white'
                    : 'bg-white border-slate-200'
                  }`}>
                    {formData[symptom.id as keyof SymptomData] && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    )}
                  </div>
                  <div>
                    <h4 className={`font-bold transition-colors ${formData[symptom.id as keyof SymptomData] ? 'text-rose-700' : 'text-slate-800'}`}>
                      {symptom.label}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">{symptom.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-10 animate-in slide-in-from-right-4 duration-500">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-slate-700 ml-1">Fast Food Consumption</label>
                <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md">Dietary Marker</span>
              </div>
              <div className="flex flex-wrap gap-4">
                {['rarely', 'occasionally', 'frequently'].map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleInputChange('fastFood', opt)}
                    className={`flex-1 min-w-[120px] p-5 rounded-2xl border-2 capitalize transition-all font-bold ${
                      formData.fastFood === opt
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100 scale-105'
                      : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-slate-700 ml-1">Physical Activity Level</label>
                <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md">Metabolic Marker</span>
              </div>
              <div className="flex flex-wrap gap-4">
                {['none', 'moderate', 'regular'].map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleInputChange('exercise', opt)}
                    className={`flex-1 min-w-[120px] p-5 rounded-2xl border-2 capitalize transition-all font-bold ${
                      formData.exercise === opt
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-100 scale-105'
                      : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-10 border-t border-slate-100">
          {step > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="px-8 py-4 text-slate-400 font-bold hover:text-slate-800 transition-colors flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" /></svg>
              Go Back
            </button>
          ) : (
             <div className="w-10"></div>
          )}
          
          <div>
            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl active:scale-[0.98] flex items-center gap-3"
              >
                <span>Continue</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </button>
            ) : (
              <button
                type="submit"
                className="bg-rose-500 text-white px-12 py-4 rounded-2xl font-bold hover:bg-rose-600 transition-all shadow-xl shadow-rose-200 active:scale-[0.98] flex items-center gap-3"
              >
                <span>Analyze Results</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default AssessmentForm;
