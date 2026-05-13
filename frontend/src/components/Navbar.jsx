import { Link, useNavigate } from 'react-router-dom';
import { Home as HomeIcon, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const userInfo = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null;

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-tr from-brand-500 to-indigo-500 text-white p-2.5 rounded-xl shadow-lg shadow-brand-500/30 group-hover:shadow-brand-500/50 transition duration-300">
              <HomeIcon className="w-6 h-6" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">HostelHub</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/rooms" className="text-slate-600 hover:text-brand-600 font-medium transition duration-200">Rooms</Link>
            
            {userInfo ? (
              <div className="flex items-center space-x-6 pl-6 border-l border-slate-200">
                <div className="flex flex-col items-end">
                  <span className="flex items-center space-x-2 text-slate-800 font-bold">
                    <span>{userInfo.name}</span>
                  </span>
                  <span className="text-xs font-bold text-brand-600 uppercase tracking-widest">{userInfo.role}</span>
                </div>
                
                {userInfo.role === 'admin' && (
                  <Link to="/admin-dashboard" className="text-slate-600 hover:text-brand-600 font-medium transition duration-200">Dashboard</Link>
                )}
                {userInfo.role === 'receptionist' && (
                  <Link to="/reception-dashboard" className="text-slate-600 hover:text-brand-600 font-medium transition duration-200">Dashboard</Link>
                )}
                {userInfo.role === 'user' && (
                  <Link to="/user-dashboard" className="text-slate-600 hover:text-brand-600 font-medium transition duration-200">My Bookings</Link>
                )}
                
                <button 
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-slate-500 hover:text-red-500 font-medium transition duration-200 bg-slate-50 hover:bg-red-50 px-3 py-2 rounded-lg"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4 pl-4">
                <Link to="/login" className="text-slate-600 hover:text-brand-600 font-medium transition duration-200">Login</Link>
                <Link to="/register" className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg transition duration-300 shadow-lg shadow-slate-900/20 font-medium border border-transparent hover:border-slate-700">
                  Create Account
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
