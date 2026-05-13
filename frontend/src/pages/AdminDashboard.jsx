import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { Building, CheckCircle, Users, Banknote, ShieldCheck } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ rooms: 0, bookings: 0, users: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [roomsRes, bookingsRes, usersRes] = await Promise.all([
          api.get('/rooms'),
          api.get('/bookings'),
          api.get('/users')
        ]);
        
        const completedBookings = bookingsRes.data.filter(b => b.status === 'completed');
        const revenue = completedBookings.reduce((sum, b) => sum + b.totalPrice, 0);

        setStats({
          rooms: roomsRes.data.length,
          bookings: bookingsRes.data.length,
          users: usersRes.data.length,
          revenue
        });
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  if (loading) return <div className="py-20 text-center animate-pulse text-indigo-600">Loading Admin Portal...</div>;

  return (
    <div className="py-8 animate-fade-in space-y-8">
      <div>
        <h1 className="text-4xl font-extrabold text-stone-900 tracking-tight">Admin Dashboard</h1>
        <p className="text-stone-500 mt-2">Complete system overview and management.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center space-x-4">
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl"><Banknote size={28} /></div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Total Revenue</p>
            <h3 className="text-3xl font-extrabold text-stone-900">₹{(stats.revenue || 0).toLocaleString('en-IN')}</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center space-x-4">
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-xl"><Building size={28} /></div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Total Rooms</p>
            <h3 className="text-3xl font-extrabold text-stone-900">{stats.rooms}</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center space-x-4">
          <div className="p-4 bg-brand-50 text-brand-600 rounded-xl"><CheckCircle size={28} /></div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Total Bookings</p>
            <h3 className="text-3xl font-extrabold text-stone-900">{stats.bookings}</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center space-x-4">
          <div className="p-4 bg-amber-50 text-amber-600 rounded-xl"><Users size={28} /></div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Registered Users</p>
            <h3 className="text-3xl font-extrabold text-stone-900">{stats.users}</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/admin/rooms" className="bg-stone-900 p-6 rounded-2xl shadow-lg hover:bg-stone-800 transition text-white group">
          <Building className="w-8 h-8 mb-4 opacity-80 group-hover:opacity-100" />
          <h3 className="text-xl font-bold mb-1">Manage Rooms</h3>
          <p className="text-sm text-stone-400">Add, edit, or remove hostel rooms.</p>
        </Link>
        <Link to="/admin/staff" className="bg-indigo-600 p-6 rounded-2xl shadow-lg hover:bg-indigo-700 transition text-white group">
          <ShieldCheck className="w-8 h-8 mb-4 opacity-80 group-hover:opacity-100" />
          <h3 className="text-xl font-bold mb-1">Manage Staff</h3>
          <p className="text-sm text-indigo-200">Create and manage receptionist accounts.</p>
        </Link>
        <Link to="/admin/reports" className="bg-emerald-600 p-6 rounded-2xl shadow-lg hover:bg-emerald-700 transition text-white group">
          <Banknote className="w-8 h-8 mb-4 opacity-80 group-hover:opacity-100" />
          <h3 className="text-xl font-bold mb-1">Financial Reports</h3>
          <p className="text-sm text-emerald-200">View detailed revenue and occupancy data.</p>
        </Link>
      </div>

    </div>
  );
};

export default AdminDashboard;
