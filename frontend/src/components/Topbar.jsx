import { useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon } from 'lucide-react';

const Topbar = () => {
  const navigate = useNavigate();
  const userInfoStr = localStorage.getItem('userInfo');
  const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <header className="h-20 bg-white border-b border-orange-100 flex items-center justify-end px-8 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
            <UserIcon className="w-5 h-5" />
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-bold text-stone-800">{userInfo?.name || 'User'}</div>
            <div className="text-xs text-stone-500 capitalize">{userInfo?.role || 'Guest'}</div>
          </div>
        </div>
        <div className="h-8 w-px bg-stone-200"></div>
        <button 
          onClick={handleLogout}
          className="flex items-center space-x-2 text-stone-500 hover:text-red-500 transition font-medium text-sm"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
