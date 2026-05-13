import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Lock, Mail, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      // Role-based redirect according to new spec
      if (data.role === 'receptionist') navigate('/receptionist/overview');
      else if (data.role === 'admin') navigate('/admin/overview');
      else navigate('/user/overview');
      
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-20 px-4 min-h-screen bg-orange-50 font-sans">
      <div className="bg-white rounded-3xl shadow-xl border border-orange-100 w-full max-w-md p-8 sm:p-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">Welcome Back</h2>
          <p className="text-stone-500 mt-2 text-lg">Sign in to your StayHub account</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm font-medium flex items-center animate-slide-up">
            <span className="w-2 h-2 bg-red-600 rounded-full mr-2 animate-pulse"></span>
            {error}
          </div>
        )}

        <form onSubmit={submitHandler} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-stone-600 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-orange-400" />
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-orange-50/50 border border-orange-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all duration-200 text-stone-800"
                placeholder="you@example.com"
                required 
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-stone-600 mb-2">Password</label>
            <div className="relative">
              <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-orange-400" />
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-orange-50/50 border border-orange-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all duration-200 text-stone-800"
                placeholder="••••••••"
                required 
              />
            </div>
          </div>
          
          <div className="pt-2">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-orange-600 text-white font-bold py-4 px-4 rounded-xl hover:bg-orange-700 transition duration-300 shadow-lg shadow-orange-600/20 flex items-center justify-center space-x-2 group disabled:opacity-70"
            >
              <span>{loading ? 'Signing In...' : 'Sign In'}</span>
              {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-stone-500 font-medium text-lg">
          New here?{' '}
          <Link to="/register" className="text-orange-600 hover:text-orange-700 transition font-bold border-b border-transparent hover:border-orange-600 pb-0.5">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
