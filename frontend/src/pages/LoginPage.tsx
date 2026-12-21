import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import * as authApi from '../api/authApi';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        const { data } = await authApi.login(email, password);
        login(data);
        navigate('/');
      } else {
        const { data } = await authApi.register(name, email, password);
        login(data);
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1117] flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-col justify-center items-center w-5/12 bg-[#1a1d2e] border-r border-[#252840] px-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-[#e94560] rounded-lg p-3">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
              <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/>
            </svg>
          </div>
          <span className="text-white font-bold text-3xl">Book Worm</span>
        </div>
        <p className="text-[#8b8fa8] text-center text-base leading-relaxed max-w-xs">
          Your favourite e-bookstore. Discover thousands of books across every genre.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-3 w-full max-w-xs">
          {['Fiction', 'Technology', 'Self-Help', 'Finance', 'Productivity', 'Biography'].map((cat) => (
            <div key={cat} className="bg-[#0f1117] border border-[#333652] rounded-lg px-3 py-2 text-xs text-[#8b8fa8] text-center">
              {cat}
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-10">
        {/* Mobile logo */}
        <div className="flex lg:hidden items-center gap-2 mb-8">
          <div className="bg-[#e94560] rounded p-1.5">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/>
            </svg>
          </div>
          <span className="text-white font-bold text-xl">Book Worm</span>
        </div>

        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-bold text-white mb-1">
            {mode === 'login' ? 'Welcome back' : 'Create account'}
          </h2>
          <p className="text-[#8b8fa8] text-sm mb-6">
            {mode === 'login' ? 'Sign in to continue browsing books' : 'Join and start reading today'}
          </p>

          {/* Tab switcher */}
          <div className="flex bg-[#1a1d2e] rounded-xl p-1 mb-6">
            {(['login', 'register'] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
                  mode === m ? 'bg-[#e94560] text-white' : 'text-[#8b8fa8] hover:text-white'
                }`}>
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-sm text-[#8b8fa8] mb-1.5">Full Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required minLength={2}
                  placeholder="Arjun Sharma"
                  className="w-full bg-[#1a1d2e] border border-[#333652] rounded-lg px-4 py-2.5 text-white placeholder-[#555870] text-sm focus:outline-none focus:border-[#e94560] transition-colors" />
              </div>
            )}

            <div>
              <label className="block text-sm text-[#8b8fa8] mb-1.5">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                placeholder="arjun@demo.com"
                className="w-full bg-[#1a1d2e] border border-[#333652] rounded-lg px-4 py-2.5 text-white placeholder-[#555870] text-sm focus:outline-none focus:border-[#e94560] transition-colors" />
            </div>

            <div>
              <label className="block text-sm text-[#8b8fa8] mb-1.5">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}
                placeholder="••••••••"
                className="w-full bg-[#1a1d2e] border border-[#333652] rounded-lg px-4 py-2.5 text-white placeholder-[#555870] text-sm focus:outline-none focus:border-[#e94560] transition-colors" />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button type="submit" disabled={loading}
              className="w-full bg-[#e94560] hover:bg-[#c73652] disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg transition-colors mt-1">
              {loading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-5 p-3.5 bg-[#1a1d2e] border border-[#333652] rounded-xl">
            <p className="text-[11px] text-[#8b8fa8] font-semibold uppercase tracking-wider mb-2">Demo Credentials</p>
            <div className="grid grid-cols-2 gap-1 text-xs">
              <span className="text-[#8b8fa8]">Email:</span>
              <span className="text-[#e94560]">arjun@demo.com</span>
              <span className="text-[#8b8fa8]">Password:</span>
              <span className="text-[#e94560]">password123</span>
              <span className="text-[#8b8fa8]">Gift Points:</span>
              <span className="text-green-400">350 pts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
