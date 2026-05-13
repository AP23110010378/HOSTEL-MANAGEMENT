import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const DashboardLayout = ({ allowedRoles }) => {
  const userInfoStr = localStorage.getItem('userInfo');
  const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;

  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userInfo.role)) {
    // Redirect to their own dashboard if they try to access another role's route
    if (userInfo.role === 'admin') return <Navigate to="/admin/overview" replace />;
    if (userInfo.role === 'receptionist') return <Navigate to="/receptionist/overview" replace />;
    return <Navigate to="/user/overview" replace />;
  }

  return (
    <div className="flex min-h-screen bg-orange-50/30">
      <Sidebar role={userInfo.role} />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Topbar />
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
