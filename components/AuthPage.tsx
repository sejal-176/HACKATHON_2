
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

interface Props {
  onLogin: (user: User) => void;
}

const AuthPage: React.FC<Props> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Artificial delay for better UX feel
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const users = JSON.parse(localStorage.getItem('nova_registered_users') || '{}');

    if (isLogin) {
      const user = users[formData.email];
      if (user && user.password === formData.password) {
        const sessionUser = { id: user.id, name: user.name, email: user.email };
        localStorage.setItem('nova_user', JSON.stringify(sessionUser));
        onLogin(sessionUser);
        navigate('/');
      } else {
        setError('The email or password you entered is incorrect.');
      }
    } else {
      if (users[formData.email]) {
        setError('This email address is already registered.');
        setIsLoading(false);
        return;
      }
      const newUser = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        password: formData.password
      };
      users[formData.email] = newUser;
      localStorage.setItem('nova_registered_users', JSON.stringify(users));
      
      const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email };
      localStorage.setItem('nova_user', JSON.stringify(sessionUser));
      onLogin(sessionUser);
      navigate('/');
    }
    setIsLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto min-h-[650px] flex rounded-[2.5rem] overflow-hidden bg-white shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-500">
      {/* Decorative Side Panel */}
      <div className="hidden lg:flex w-[45%] bg-gradient-to-br from-rose-500 via-rose-600 to-indigo-700 relative p-16 flex-col justify-between overflow-hidden">
        <div className="relative z-10 space-y-6">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center font-bold italic text-white text-xl">N</div>
          <h2 className="serif text-5xl leading-tight text-white">Your Health <br/>Companion.</h2>
          <p className="text-rose-100 text-lg leading-relaxed font-medium">Join thousands of women taking control of their hormonal health through AI-powered insights.</p>
        </div>
        
        <div className="relative z-10 flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20">
          <div className="flex -space-x-3">
            {[1,2,3].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-rose-500 bg-slate-200 overflow-hidden">
                <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
              </div>
            ))}
          </div>
          <p className="text-white text-xs font-semibold">Joined by 2,000+ women today</p>
        </div>

        {/* Abstract Background Elements */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-rose-400 rounded-full opacity-30 blur-[80px]"></div>
        <div className="absolute top-1/2 -right-20 w-64 h-64 bg-indigo-400 rounded-full opacity-20 blur-[60px]"></div>
      </div>

      {/* Auth Form Panel */}
      <div className="w-full lg:w-[55%] p-10 md:p-20 flex flex-col justify-center bg-white">
        <div className="mb-10">
          <h1 className="serif text-3xl font-bold text-slate-800">{isLogin ? 'Welcome Back' : 'Create an Account'}</h1>
          <p className="text-slate-500 mt-2 font-medium">
            {isLogin ? "Continue your journey with personalized tracking." : "Start your clinical-grade PCOS risk assessment."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-rose-50 focus:border-rose-300 outline-none transition-all placeholder:text-slate-400"
                placeholder="How should we call you?"
              />
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
            <input 
              required
              type="email" 
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-rose-50 focus:border-rose-300 outline-none transition-all placeholder:text-slate-400"
              placeholder="name@email.com"
            />
          </div>

          <div className="space-y-2 relative">
            <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
            <div className="relative">
              <input 
                required
                type={showPassword ? "text" : "password"} 
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-rose-50 focus:border-rose-300 outline-none transition-all placeholder:text-slate-400"
                placeholder="Minimum 8 characters"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.888 9.888L4.222 4.222m15.556 15.556l-5.667-5.667" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 p-4 rounded-xl text-xs font-bold flex items-center gap-2 animate-shake">
              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
              {error}
            </div>
          )}

          <button 
            disabled={isLoading}
            className={`w-full bg-slate-900 text-white font-bold py-5 rounded-[1.25rem] shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-3 group overflow-hidden relative ${isLoading ? 'opacity-80' : 'hover:bg-slate-800'}`}
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <span>{isLogin ? 'Sign in to your account' : 'Join Nova Health'}</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </>
            )}
          </button>
        </form>

        <div className="mt-12 text-center">
          <p className="text-slate-400 text-sm font-medium">
            {isLogin ? "First time here?" : "Already have an account?"}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-rose-500 hover:text-rose-600 font-bold underline underline-offset-4 decoration-rose-200 hover:decoration-rose-500 transition-all"
            >
              {isLogin ? "Create a free account" : "Sign in instead"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
