import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { BedDouble, CalendarCheck, CreditCard, ArrowRight } from 'lucide-react';

const UserDashboard = () => {
  const [stats, setStats] = useState({
    availableRooms: 0,
    activeBookings: 0,
    pendingBookings: 0,
    totalSpent: 0,
    recentBookings: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [roomsRes, bookingsRes] = await Promise.all([
          api.get('/rooms?status=available'),
          api.get('/bookings/mybookings')
        ]);

        const availableRoomsCount = roomsRes.data.length;
        const bookings = bookingsRes.data;
        
        const activeBookings = bookings.filter(b => b.status === 'active');
        const pendingBookings = bookings.filter(b => b.status === 'pending');
        const totalSpent = bookings.filter(b => b.status === 'completed').reduce((acc, curr) => acc + curr.totalPrice, 0);
        
        // Sort bookings by checkInDate descending
        const sortedBookings = [...bookings].sort((a, b) => new Date(b.checkIn) - new Date(a.checkIn));

        setStats({
          availableRooms: availableRoomsCount,
          activeBookings: activeBookings.length,
          pendingBookings: pendingBookings.length,
          totalSpent: totalSpent,
          recentBookings: sortedBookings.slice(0, 3)
        });
      } catch (err) {
        setError('Failed to fetch dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
    </div>
  );

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900">Welcome back, {userInfo?.name.split(' ')[0]}!</h1>
          <p className="text-stone-500 mt-2">Here is what's happening with your account today.</p>
        </div>
        <div className="flex space-x-3">
          <Link to="/user/rooms" className="px-4 py-2 bg-white border border-orange-200 text-orange-600 rounded-lg font-medium hover:bg-orange-50 transition shadow-sm">
            Browse Rooms
          </Link>
          <Link to="/user/my-bookings" className="px-4 py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition shadow-sm shadow-orange-600/30">
            View All Bookings
          </Link>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">{error}</div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
            <BedDouble className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Available Rooms</p>
            <h3 className="text-2xl font-bold text-stone-900">{stats.availableRooms}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Active Bookings</p>
            <h3 className="text-2xl font-bold text-stone-900">{stats.activeBookings}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Awaiting Approval</p>
            <h3 className="text-2xl font-bold text-stone-900">{stats.pendingBookings}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Total Spent</p>
            <h3 className="text-2xl font-bold text-stone-900">₹{(stats.totalSpent || 0).toLocaleString('en-IN')}</h3>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-orange-100 flex justify-between items-center bg-stone-50/50">
          <h2 className="text-lg font-bold text-stone-900">Recent Bookings</h2>
          <Link to="/user/my-bookings" className="text-sm text-orange-600 font-medium hover:text-orange-700 flex items-center">
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
        <div className="p-6">
          {stats.recentBookings.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CalendarCheck className="w-8 h-8 text-stone-400" />
              </div>
              <p className="text-stone-500 font-medium">You haven't made any bookings yet.</p>
              <Link to="/user/rooms" className="text-orange-600 hover:text-orange-700 font-bold mt-2 inline-block">Book a room</Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-xs font-semibold text-stone-500 uppercase tracking-wider border-b border-stone-200">
                    <th className="pb-3 pr-4">Room</th>
                    <th className="pb-3 px-4">Check In</th>
                    <th className="pb-3 px-4">Check Out</th>
                    <th className="pb-3 px-4">Status</th>
                    <th className="pb-3 pl-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {stats.recentBookings.map((booking) => (
                    <tr key={booking._id} className="hover:bg-stone-50/50 transition">
                      <td className="py-4 pr-4 font-medium text-stone-900">
                        Room {booking.room?.roomNumber} <span className="text-stone-400 text-xs ml-1">({booking.room?.type})</span>
                      </td>
                      <td className="py-4 px-4 text-stone-600">{new Date(booking.checkIn).toLocaleDateString()}</td>
                      <td className="py-4 px-4 text-stone-600">{new Date(booking.checkOut).toLocaleDateString()}</td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          booking.status === 'active' ? 'bg-blue-100 text-blue-700' :
                          booking.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                          booking.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="py-4 pl-4 text-right font-bold text-stone-900">₹{(booking.totalPrice || 0).toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
