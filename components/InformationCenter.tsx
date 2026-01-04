
import React from 'react';

const InformationCenter: React.FC = () => {
  const sections = [
    {
      title: "What is PCOS?",
      content: "Polycystic Ovary Syndrome (PCOS) is a hormonal disorder common among women of reproductive age. Women with PCOS may have infrequent or prolonged menstrual periods or excess male hormone (androgen) levels.",
      icon: "🧬"
    },
    {
      title: "Common Symptoms",
      content: "Symptoms often vary. Diagnosis is usually made when you have at least two of these: irregular periods, excess androgen (hirsutism, acne), or polycystic ovaries (fluid-filled sacs seen via ultrasound).",
      icon: "🔍"
    },
    {
      title: "Lifestyle Management",
      content: "Focusing on a low-glycemic diet, regular exercise, and stress management can significantly reduce symptom severity and improve hormonal balance.",
      icon: "🥗"
    },
    {
      title: "When to see a Doctor",
      content: "If you have irregular periods, infertility, or signs of excess androgen such as worsening hirsutism, acne, and male-pattern baldness, consult an endocrinologist or gynecologist.",
      icon: "👩‍⚕️"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
      <div className="text-center space-y-4">
        <h1 className="serif text-4xl text-slate-800">Knowledge Hub</h1>
        <p className="text-slate-500">Essential information to help you navigate your PCOS journey.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {sections.map((section, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="text-3xl mb-4">{section.icon}</div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">{section.title}</h3>
            <p className="text-slate-600 leading-relaxed text-sm">{section.content}</p>
          </div>
        ))}
      </div>

      <div className="bg-rose-50 p-8 rounded-3xl border border-rose-100">
        <h3 className="text-rose-800 font-bold mb-4 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Important Note
        </h3>
        <p className="text-rose-700 text-sm leading-relaxed">
          The information provided here and by our AI tool is for educational purposes only. PCOS is a complex medical condition that requires clinical diagnosis through blood tests and imaging. Never disregard professional medical advice or delay seeking it because of something you have read on this website.
        </p>
      </div>
    </div>
  );
};

export default InformationCenter;
