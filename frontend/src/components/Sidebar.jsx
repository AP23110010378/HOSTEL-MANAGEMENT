import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BedDouble, CalendarCheck, User, Users, Settings, BarChart3, Clock, DoorOpen } from 'lucide-react';

const Sidebar = ({ role }) => {
  const location = useLocation();

  const getLinks = () => {
    switch (role) {
      case 'admin':
        return [
          { name: 'Overview', path: '/admin/overview', icon: LayoutDashboard },
          { name: 'Rooms', path: '/admin/rooms', icon: BedDouble },
          { name: 'Bookings', path: '/admin/bookings', icon: CalendarCheck },
          { name: 'Users', path: '/admin/users', icon: Users },
          { name: 'Staff', path: '/admin/staff', icon: Settings },
          { name: 'Reports', path: '/admin/reports', icon: BarChart3 },
        ];
      case 'receptionist':
        return [
          { name: 'Overview', path: '/receptionist/overview', icon: LayoutDashboard },
          { name: 'Room Status', path: '/receptionist/room-status', icon: DoorOpen },
          { name: 'Bookings', path: '/receptionist/bookings', icon: CalendarCheck },
          { name: 'Check In/Out', path: '/receptionist/checkinout', icon: Clock },
          { name: 'Guests', path: '/receptionist/guests', icon: Users },
        ];
      default:
        return [
          { name: 'Overview', path: '/user/overview', icon: LayoutDashboard },
          { name: 'Rooms', path: '/user/rooms', icon: BedDouble },
          { name: 'My Bookings', path: '/user/my-bookings', icon: CalendarCheck },
          { name: 'Profile', path: '/user/profile', icon: User },
        ];
    }
  };

  const links = getLinks();

  return (
    <aside className="w-64 bg-stone-900 text-stone-300 min-h-screen flex flex-col hidden md:flex fixed h-full shadow-2xl z-20">
      <div className="p-6">
        <div className="text-2xl font-bold text-orange-500 tracking-tight">StayHub</div>
        <div className="text-xs text-stone-500 uppercase tracking-widest mt-1">{role} Portal</div>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-2">
        {links.map((link) => {
          const isActive = location.pathname.startsWith(link.path);
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition duration-200 ${
                isActive 
                  ? 'bg-orange-600 text-white font-medium shadow-lg shadow-orange-600/20' 
                  : 'hover:bg-stone-800 hover:text-white'
              }`}
            >
              <link.icon className="w-5 h-5" />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
