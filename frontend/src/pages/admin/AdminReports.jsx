import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { BarChart3, TrendingUp, Users, Building, BedDouble } from 'lucide-react';

const AdminReports = () => {
  const [loading, setLoading] = useState(true);
  const [reportData, setReportData] = useState({
    totalRevenue: 0,
    occupancyRate: 0,
    typeBreakdown: {},
    totalBookings: 0,
    averageStayLength: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [roomsRes, bookingsRes] = await Promise.all([
        api.get('/rooms'),
        api.get('/bookings')
      ]);

      const rooms = roomsRes.data;
      const bookings = bookingsRes.data;

      // Revenue (only from completed bookings)
      const completedBookings = bookings.filter(b => b.status === 'completed');
      const totalRevenue = completedBookings.reduce((sum, b) => sum + b.totalPrice, 0);

      // Occupancy Rate (Currently Occupied / Total Rooms)
      const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;
      const totalRooms = rooms.length;
      const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

      // Average Stay Length
      const totalNights = completedBookings.reduce((sum, b) => sum + b.nights, 0);
      const averageStayLength = completedBookings.length > 0 ? (totalNights / completedBookings.length).toFixed(1) : 0;

      // Breakdown by room type
      const typeBreakdown = {};
      
      // Initialize with all types
      ['single', 'double', 'dormitory', 'deluxe', 'suite'].forEach(type => {
        typeBreakdown[type] = {
          count: rooms.filter(r => r.type === type).length,
          revenue: 0,
          bookings: 0
        };
      });

      // Calculate revenue and bookings per type
      completedBookings.forEach(booking => {
        if (booking.room && booking.room.type) {
          const type = booking.room.type;
          if (typeBreakdown[type]) {
            typeBreakdown[type].revenue += booking.totalPrice;
            typeBreakdown[type].bookings += 1;
          }
        }
      });

      setReportData({
        totalRevenue,
        occupancyRate,
        typeBreakdown,
        totalBookings: completedBookings.length,
        averageStayLength
      });

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div></div>;

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-stone-900">Financial Reports</h1>
        <p className="text-stone-500 mt-1">Analytics and revenue overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-600 rounded-3xl shadow-lg p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full opacity-10 -mr-10 -mt-10 blur-xl"></div>
          <h3 className="text-lg font-bold mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 opacity-80" /> Total Revenue
          </h3>
          <p className="text-4xl font-extrabold relative z-10">₹{reportData.totalRevenue.toLocaleString('en-IN')}</p>
          <p className="text-emerald-200 text-sm mt-2 font-medium">From completed stays</p>
        </div>
        
        <div className="bg-stone-900 rounded-3xl shadow-lg p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-stone-700 rounded-full opacity-20 -mr-10 -mt-10 blur-xl"></div>
          <h3 className="text-lg font-bold mb-4 flex items-center">
            <Building className="w-5 h-5 mr-2 opacity-80" /> Current Occupancy
          </h3>
          <p className="text-4xl font-extrabold relative z-10">{reportData.occupancyRate}%</p>
          <div className="w-full bg-stone-700 h-2 rounded-full mt-4">
            <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${reportData.occupancyRate}%` }}></div>
          </div>
        </div>
        
        <div className="bg-white border border-stone-200 rounded-3xl shadow-sm p-6 relative overflow-hidden">
          <h3 className="text-lg font-bold mb-4 flex items-center text-stone-700">
            <Users className="w-5 h-5 mr-2 text-stone-400" /> Avg. Stay Length
          </h3>
          <p className="text-4xl font-extrabold text-stone-900">{reportData.averageStayLength}</p>
          <p className="text-stone-500 text-sm mt-2 font-medium">Nights per booking</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
        <h2 className="text-xl font-bold text-stone-900 mb-6 flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-emerald-600" /> Revenue Breakdown by Room Type
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 text-xs font-bold text-stone-500 uppercase tracking-wider border-b border-stone-200">
                <th className="p-4 pl-6">Room Type</th>
                <th className="p-4 text-center">Total Rooms</th>
                <th className="p-4 text-center">Completed Bookings</th>
                <th className="p-4 text-right pr-6">Revenue Generated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {Object.entries(reportData.typeBreakdown).map(([type, data]) => (
                <tr key={type} className="hover:bg-emerald-50/30 transition">
                  <td className="p-4 pl-6 font-bold text-stone-900 capitalize flex items-center">
                    <BedDouble className="w-4 h-4 mr-2 text-stone-400" />
                    {type}
                  </td>
                  <td className="p-4 text-stone-600 text-center font-medium">{data.count}</td>
                  <td className="p-4 text-stone-600 text-center font-medium">{data.bookings}</td>
                  <td className="p-4 text-right pr-6 font-extrabold text-emerald-700">
                    ₹{data.revenue.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
