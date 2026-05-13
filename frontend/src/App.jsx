import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Rooms from './pages/Rooms';
import DashboardLayout from './components/DashboardLayout';
import ReceptionDashboard from './pages/ReceptionDashboard';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import UserRooms from './pages/UserRooms';
import UserBookings from './pages/UserBookings';
import UserProfile from './pages/UserProfile';

// Receptionist Imports
import RecBookings from './pages/receptionist/RecBookings';
import RecCheckInOut from './pages/receptionist/RecCheckInOut';
import RecRoomStatus from './pages/receptionist/RecRoomStatus';
import RecGuests from './pages/receptionist/RecGuests';

// Admin Imports
import AdminRooms from './pages/admin/AdminRooms';
import AdminUsers from './pages/admin/AdminUsers';
import AdminStaff from './pages/admin/AdminStaff';
import AdminReports from './pages/admin/AdminReports';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-orange-50 selection:bg-orange-500 selection:text-white">
        <main className="flex-grow w-full">
          
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/rooms" element={<Rooms />} />
            
            {/* User Routes */}
            <Route element={<DashboardLayout allowedRoles={['user']} />}>
              <Route path="/user/overview" element={<UserDashboard />} />
              <Route path="/user/rooms" element={<UserRooms />} />
              <Route path="/user/my-bookings" element={<UserBookings />} />
              <Route path="/user/profile" element={<UserProfile />} />
            </Route>

            {/* Receptionist Routes */}
            <Route element={<DashboardLayout allowedRoles={['receptionist']} />}>
              <Route path="/receptionist/overview" element={<ReceptionDashboard />} />
              <Route path="/receptionist/room-status" element={<RecRoomStatus />} />
              <Route path="/receptionist/bookings" element={<RecBookings />} />
              <Route path="/receptionist/checkinout" element={<RecCheckInOut />} />
              <Route path="/receptionist/guests" element={<RecGuests />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<DashboardLayout allowedRoles={['admin']} />}>
              <Route path="/admin/overview" element={<AdminDashboard />} />
              <Route path="/admin/rooms" element={<AdminRooms />} />
              <Route path="/admin/bookings" element={<RecBookings />} />
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/staff" element={<AdminStaff />} />
              <Route path="/admin/reports" element={<AdminReports />} />
            </Route>
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
