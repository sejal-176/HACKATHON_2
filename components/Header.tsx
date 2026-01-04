
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { User } from '../types';

interface Props {
  user: User | null;
  onLogout: () => void;
}

const Header: React.FC<Props> = ({ user, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-rose-400 to-rose-600 rounded-xl rotate-3 group-hover:rotate-0 transition-all duration-300 flex items-center justify-center text-white font-bold italic shadow-lg shadow-rose-200">
            N
          </div>
          <span className="serif text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600">
            Nova
          </span>
        </Link>
        
        <nav className="hidden lg:flex items-center gap-1 bg-slate-50 p-1 rounded-2xl border border-slate-100">
          {[
            { name: 'Home', path: '/' },
            { name: 'Assessment', path: '/assess' },
            { name: 'Information', path: '/info' },
            { name: 'AI Assistant', path: '/chat' },
          ].map((item) => (
            <Link 
              key={item.path}
              to={item.path} 
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive(item.path) 
                ? 'bg-white text-rose-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {item.name}
            </Link>
          ))}
          {user && (
            <Link 
              to="/history" 
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive('/history') 
                ? 'bg-white text-rose-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              History
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-800 leading-none">{user.name}</p>
                <p className="text-[10px] text-emerald-500 font-medium mt-0.5">Verified Patient</p>
              </div>
              <div className="relative group">
                <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center font-bold text-xs border-2 border-white shadow-sm ring-1 ring-rose-200">
                  {getInitials(user.name)}
                </div>
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
                   <button 
                    onClick={() => { onLogout(); navigate('/'); }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link 
              to="/auth" 
              className="bg-rose-500 px-6 py-2.5 rounded-xl text-white font-bold text-sm hover:bg-rose-600 transition-all shadow-lg shadow-rose-100 active:scale-95"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
