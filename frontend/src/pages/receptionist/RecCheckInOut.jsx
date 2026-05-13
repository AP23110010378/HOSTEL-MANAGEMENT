import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { LogIn, LogOut, CheckCircle2 } from 'lucide-react';

const RecCheckInOut = () => {
  const [activeTab, setActiveTab] = useState('checkin'); // 'checkin' | 'checkout'
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get('/bookings');
      setBookings(data);
    } catch (err) {
      console.error(err);
      showToast('Failed to load check-in/out data');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleAction = async (id, newStatus, successMsg) => {
    setActionLoading(id);
    try {
      await api.put(`/bookings/${id}`, { status: newStatus });
      showToast(successMsg);
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || 'Action failed');
    } finally {
      setActionLoading(null);
    }
  };

  const todayStr = new Date().toISOString().split('T')[0];

  const dueCheckIns = bookings.filter(b => 
    b.status === 'active' && new Date(b.checkIn).toISOString().split('T')[0] === todayStr
  );

  const dueCheckOuts = bookings.filter(b => 
    b.status === 'checked-in' && new Date(b.checkOut).toISOString().split('T')[0] === todayStr
  );

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div></div>;

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      {toast && (
        <div className="fixed bottom-6 right-6 bg-stone-900 text-white px-6 py-3 rounded-lg shadow-2xl z-50 flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>{toast}</span>
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-stone-900">Today's Check In & Out</h1>
        <p className="text-stone-500 mt-1">Manage today's arrivals and departures.</p>
      </div>

      <div className="bg-stone-200/50 p-1.5 rounded-xl flex max-w-md">
        <button 
          onClick={() => setActiveTab('checkin')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition flex items-center justify-center ${activeTab === 'checkin' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
        >
          <LogIn className="w-4 h-4 mr-2" /> Due Check-Ins ({dueCheckIns.length})
        </button>
        <button 
          onClick={() => setActiveTab('checkout')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition flex items-center justify-center ${activeTab === 'checkout' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
        >
          <LogOut className="w-4 h-4 mr-2" /> Due Check-Outs ({dueCheckOuts.length})
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 text-xs font-bold text-stone-500 uppercase tracking-wider border-b border-stone-200">
              <th className="p-4 pl-6">Guest Name</th>
              <th className="p-4">Room Number</th>
              <th className="p-4">Booking ID</th>
              <th className="p-4">Total (₹)</th>
              <th className="p-4">Payment Status</th>
              <th className="p-4 text-right pr-6">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {activeTab === 'checkin' ? (
              dueCheckIns.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-12 text-stone-500">No pending check-ins for today.</td></tr>
              ) : (
                dueCheckIns.map(booking => (
                  <tr key={booking._id} className="hover:bg-orange-50/30 transition">
                    <td className="p-4 pl-6 font-bold text-stone-900">{booking.guestName}</td>
                    <td className="p-4 font-medium text-stone-700">Room {booking.room?.roomNumber}</td>
                    <td className="p-4 text-stone-500">{booking.bookingId}</td>
                    <td className="p-4 font-extrabold text-stone-900">₹{booking.totalPrice.toLocaleString('en-IN')}</td>
                    <td className="p-4">
                      {booking.paymentStatus === 'paid' ? (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold">Paid</span>
                      ) : (
                        <span className="px-2 py-1 bg-stone-100 text-stone-500 rounded text-xs font-bold">Unpaid</span>
                      )}
                    </td>
                    <td className="p-4 text-right pr-6">
                      <button 
                        onClick={() => handleAction(booking._id, 'checked-in', 'Guest checked in successfully!')}
                        disabled={actionLoading === booking._id}
                        className="px-4 py-2 bg-blue-50 text-blue-600 font-bold rounded-lg hover:bg-blue-100 transition shadow-sm text-sm"
                      >
                        Confirm Check-In
                      </button>
                    </td>
                  </tr>
                ))
              )
            ) : (
              dueCheckOuts.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-12 text-stone-500">No pending check-outs for today.</td></tr>
              ) : (
                dueCheckOuts.map(booking => (
                  <tr key={booking._id} className="hover:bg-orange-50/30 transition">
                    <td className="p-4 pl-6 font-bold text-stone-900">{booking.guestName}</td>
                    <td className="p-4 font-medium text-stone-700">Room {booking.room?.roomNumber}</td>
                    <td className="p-4 text-stone-500">{booking.bookingId}</td>
                    <td className="p-4 font-extrabold text-stone-900">₹{booking.totalPrice.toLocaleString('en-IN')}</td>
                    <td className="p-4">
                      {booking.paymentStatus === 'paid' ? (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold">Paid</span>
                      ) : (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-bold">Unpaid</span>
                      )}
                    </td>
                    <td className="p-4 text-right pr-6">
                      <button 
                        onClick={() => {
                          if (booking.paymentStatus !== 'paid') {
                            alert('Please collect payment on the Bookings page before check-out.');
                            return;
                          }
                          handleAction(booking._id, 'completed', 'Guest checked out successfully! Room is now available.');
                        }}
                        disabled={actionLoading === booking._id}
                        className="px-4 py-2 bg-purple-50 text-purple-600 font-bold rounded-lg hover:bg-purple-100 transition shadow-sm text-sm"
                      >
                        Confirm Check-Out
                      </button>
                    </td>
                  </tr>
                ))
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecCheckInOut;
