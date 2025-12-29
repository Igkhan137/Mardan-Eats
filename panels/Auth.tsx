
import React, { useState } from 'react';
import { useApp } from '../store';
import { UserRole } from '../types';

const Auth: React.FC = () => {
  const { setCurrentUser } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleQuickLogin = (role: UserRole) => {
    const names = {
      [UserRole.CUSTOMER]: 'John Doe',
      [UserRole.ADMIN]: 'Global Admin',
      [UserRole.RESTAURANT]: 'Spice Garden Owner',
      [UserRole.RIDER]: 'Mike Rider'
    };
    
    const mockUser = {
      id: `mock-${role}`,
      name: names[role],
      email: `${role.toLowerCase()}@mardaneats.com`,
      role: role,
      status: 'ACTIVE' as const
    };
    setCurrentUser(mockUser);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gray-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-rose-900 via-gray-900 to-black"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg px-6">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black text-white tracking-tighter italic mb-2">MARDAN<span className="text-rose-500 not-italic">EATS</span></h1>
          <p className="text-gray-400 text-sm font-medium">Discover the best food & drinks in Mardan</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden p-8">
          <div className="flex border-b mb-8">
            <button className="flex-1 py-3 text-sm font-bold border-b-2 border-rose-600 text-rose-600">Login</button>
            <button className="flex-1 py-3 text-sm font-bold text-gray-400 hover:text-gray-600 transition">Sign up</button>
          </div>

          <div className="space-y-4 mb-10">
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full p-4 pl-12 border border-gray-100 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none bg-gray-50 transition-all text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">✉️</span>
            </div>
            <div className="relative">
              <input 
                type="password" 
                placeholder="Password" 
                className="w-full p-4 pl-12 border border-gray-100 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none bg-gray-50 transition-all text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔒</span>
            </div>
            <button className="w-full py-4 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition-all shadow-lg shadow-rose-200">
              Continue
            </button>
          </div>

          <div className="relative mb-10">
            <hr />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-[10px] text-gray-400 font-black uppercase tracking-widest">
              Demo Access
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <AuthOption onClick={() => handleQuickLogin(UserRole.CUSTOMER)} emoji="🍔" label="Customer" />
            <AuthOption onClick={() => handleQuickLogin(UserRole.RESTAURANT)} emoji="🍳" label="Kitchen" />
            <AuthOption onClick={() => handleQuickLogin(UserRole.RIDER)} emoji="🛵" label="Rider" />
            <AuthOption onClick={() => handleQuickLogin(UserRole.ADMIN)} emoji="⚙️" label="Admin" />
          </div>
        </div>

        <p className="text-center text-gray-500 text-[10px] mt-8 uppercase font-bold tracking-widest">
          By continuing, you agree to our Terms of Service & Privacy Policy
        </p>
      </div>
    </div>
  );
};

const AuthOption = ({ emoji, label, onClick }: { emoji: string; label: string; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center gap-1 p-3 border border-gray-100 rounded-2xl hover:bg-rose-50 hover:border-rose-100 transition group"
  >
    <span className="text-xl group-hover:scale-110 transition-transform">{emoji}</span>
    <span className="text-[10px] font-bold uppercase text-gray-500 group-hover:text-rose-600">{label}</span>
  </button>
);

export default Auth;
