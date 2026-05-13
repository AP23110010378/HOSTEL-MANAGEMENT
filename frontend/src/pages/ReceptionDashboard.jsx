import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { BedDouble, CalendarCheck, Clock, Users, ArrowRight, LogIn, LogOut } from 'lucide-react';

const ReceptionDashboard = () => {
  const [stats, setStats] = useState({
    availableRooms: 0,
    occupiedRooms: 0,
    todaysCheckIns: 0,
    todaysCheckOuts: 0,
    pendingApprovals: 0,
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [roomsRes, bookingsRes] = await Promise.all([
          api.get('/rooms'),
          api.get('/bookings')
        ]);

        const rooms = roomsRes.data;
        const bookings = bookingsRes.data;
        
        const todayStr = new Date().toISOString().split('T')[0];

        const todaysCheckIns = bookings.filter(b => b.status === 'active' && new Date(b.checkIn).toISOString().split('T')[0] === todayStr).length;
        const todaysCheckOuts = bookings.filter(b => b.status === 'checked-in' && new Date(b.checkOut).toISOString().split('T')[0] === todayStr).length;

        setStats({
          availableRooms: rooms.filter(r => r.status === 'available').length,
          occupiedRooms: rooms.filter(r => r.status === 'occupied').length,
          todaysCheckIns,
          todaysCheckOuts,
          pendingApprovals: bookings.filter(b => b.status === 'pending').length
        });

        // Sort bookings by created descending
        const sortedBookings = [...bookings].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setRecentBookings(sortedBookings.slice(0, 5));

      } catch (err) {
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
          <h1 className="text-3xl font-extrabold text-stone-900">Desk Overview</h1>
          <p className="text-stone-500 mt-2">Welcome back, {userInfo?.name}! Here's the current status.</p>
        </div>
        <div className="flex space-x-3">
          <Link to="/receptionist/checkinout" className="px-4 py-2 bg-white border border-orange-200 text-orange-600 rounded-lg font-medium hover:bg-orange-50 transition shadow-sm">
            Check In / Out
          </Link>
          <Link to="/receptionist/bookings" className="px-4 py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition shadow-sm shadow-orange-600/30">
            Manage Bookings
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-orange-100">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><BedDouble size={20} /></div>
            <h3 className="text-2xl font-bold text-stone-900">{stats.availableRooms}</h3>
          </div>
          <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Available Rooms</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-orange-100">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-red-50 text-red-600 rounded-lg"><Users size={20} /></div>
            <h3 className="text-2xl font-bold text-stone-900">{stats.occupiedRooms}</h3>
          </div>
          <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Occupied Rooms</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-orange-100">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><LogIn size={20} /></div>
            <h3 className="text-2xl font-bold text-stone-900">{stats.todaysCheckIns}</h3>
          </div>
          <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Due Check-Ins</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-orange-100">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><LogOut size={20} /></div>
            <h3 className="text-2xl font-bold text-stone-900">{stats.todaysCheckOuts}</h3>
          </div>
          <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Due Check-Outs</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-orange-100">
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><Clock size={20} /></div>
            <h3 className="text-2xl font-bold text-stone-900">{stats.pendingApprovals}</h3>
          </div>
          <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Pending Approv</p>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-orange-100 flex justify-between items-center bg-stone-50/50">
          <h2 className="text-lg font-bold text-stone-900">Latest Booking Activity</h2>
          <Link to="/receptionist/bookings" className="text-sm text-orange-600 font-medium hover:text-orange-700 flex items-center">
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs font-semibold text-stone-500 uppercase tracking-wider border-b border-stone-200">
                  <th className="pb-3 pr-4">Guest</th>
                  <th className="pb-3 px-4">Room</th>
                  <th className="pb-3 px-4">Status</th>
                  <th className="pb-3 px-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {recentBookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-stone-50/50 transition">
                    <td className="py-4 pr-4 font-bold text-stone-900">{booking.guestName}</td>
                    <td className="py-4 px-4 text-stone-600">Room {booking.room?.roomNumber || 'N/A'}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-1 rounded text-[10px] uppercase tracking-wider font-bold ${
                        booking.status === 'active' ? 'bg-blue-100 text-blue-700' :
                        booking.status === 'checked-in' ? 'bg-purple-100 text-purple-700' :
                        booking.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                        booking.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="py-4 pl-4 text-right font-bold text-stone-900">₹{booking.totalPrice.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceptionDashboard;
