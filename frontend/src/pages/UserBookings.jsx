import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { CalendarX2, CheckCircle2, XCircle, Clock, CreditCard } from 'lucide-react';

const UserBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [toast, setToast] = useState('');
  const [cancelLoading, setCancelLoading] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get('/bookings/mybookings');
      // Sort descending by creation date (assuming _id timestamp or just reverse)
      const sorted = data.reverse();
      setBookings(sorted);
      setFilteredBookings(sorted);
    } catch (err) {
      setError('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'All') {
      setFilteredBookings(bookings);
    } else {
      setFilteredBookings(bookings.filter(b => b.status === activeTab.toLowerCase()));
    }
  }, [activeTab, bookings]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    
    setCancelLoading(id);
    try {
      // The prompt asks to call PUT /api/bookings/:id with status=cancelled
      await api.put(`/bookings/${id}`, { status: 'cancelled' });
      
      // Update local state
      setBookings(bookings.map(b => b._id === id ? { ...b, status: 'cancelled' } : b));
      showToast('Booking cancelled successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setCancelLoading(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active': return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold flex items-center w-fit"><CheckCircle2 className="w-3 h-3 mr-1"/> Active</span>;
      case 'checked-in': return <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold flex items-center w-fit"><CheckCircle2 className="w-3 h-3 mr-1"/> Checked-in</span>;
      case 'completed': return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold flex items-center w-fit"><CheckCircle2 className="w-3 h-3 mr-1"/> Completed</span>;
      case 'cancelled': return <span className="px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-xs font-bold flex items-center w-fit"><XCircle className="w-3 h-3 mr-1"/> Cancelled</span>;
      case 'pending': return <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold flex items-center w-fit"><Clock className="w-3 h-3 mr-1"/> Pending</span>;
      default: return null;
    }
  };

  const totalSpent = bookings.filter(b => b.status === 'completed').reduce((acc, b) => acc + b.totalPrice, 0);
  const awaitingApproval = bookings.filter(b => b.status === 'pending').length;
  const activeCount = bookings.filter(b => b.status === 'active').length;

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div></div>;

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-stone-900 text-white px-6 py-3 rounded-lg shadow-2xl z-50 animate-slide-up flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>{toast}</span>
        </div>
      )}

      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">My Bookings</h1>
          <p className="text-stone-500 mt-1">Manage your upcoming and past stays.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white px-6 py-4 rounded-xl border border-emerald-100 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Total Spent</p>
            <p className="text-2xl font-extrabold text-stone-900">₹{totalSpent.toLocaleString('en-IN')}</p>
          </div>
        </div>
        <div className="bg-white px-6 py-4 rounded-xl border border-amber-100 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Awaiting Approval</p>
            <p className="text-2xl font-extrabold text-stone-900">{awaitingApproval}</p>
          </div>
        </div>
        <div className="bg-white px-6 py-4 rounded-xl border border-blue-100 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Active Bookings</p>
            <p className="text-2xl font-extrabold text-stone-900">{activeCount}</p>
          </div>
        </div>
      </div>

      {error && <div className="text-red-500 p-4 bg-red-50 rounded-lg">{error}</div>}

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-stone-200">
        {['All', 'Active', 'Pending', 'Completed', 'Cancelled'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 ${
              activeTab === tab 
                ? 'border-orange-600 text-orange-600' 
                : 'border-transparent text-stone-500 hover:text-stone-800 hover:border-stone-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      {filteredBookings.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-orange-100">
          <CalendarX2 className="w-16 h-16 text-stone-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-stone-800 mb-2">No bookings found</h3>
          <p className="text-stone-500 mb-6">You don't have any {activeTab !== 'All' ? activeTab.toLowerCase() : ''} bookings yet.</p>
          <Link to="/user/rooms" className="px-6 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition shadow-lg shadow-orange-600/20">
            Browse Rooms
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-50/50 text-xs font-bold text-stone-500 uppercase tracking-wider border-b border-stone-200">
                  <th className="p-4">Booking ID</th>
                  <th className="p-4">Room</th>
                  <th className="p-4">Dates & Nights</th>
                  <th className="p-4">Total Price</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredBookings.map(booking => (
                  <tr key={booking._id} className="hover:bg-stone-50/50 transition">
                    <td className="p-4">
                      <span className="font-mono text-sm font-medium text-stone-600">{booking.bookingId}</span>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-stone-900">Room {booking.room?.roomNumber}</div>
                      <div className="text-xs text-stone-500 uppercase">{booking.room?.type}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-stone-800">{new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}</div>
                      <div className="text-xs text-stone-500">{booking.nights} nights</div>
                    </td>
                    <td className="p-4">
                      <div className="font-extrabold text-stone-900">₹{booking.totalPrice.toLocaleString('en-IN')}</div>
                      {booking.paymentStatus === 'paid' ? (
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-bold mt-1 inline-block">Paid</span>
                      ) : (
                        <span className="text-xs text-stone-400 mt-1 inline-block">Pay at Counter</span>
                      )}
                    </td>
                    <td className="p-4">
                      {getStatusBadge(booking.status)}
                    </td>
                    <td className="p-4 text-right">
                      {booking.status === 'pending' && (
                        <button 
                          onClick={() => handleCancelBooking(booking._id)}
                          disabled={cancelLoading === booking._id}
                          className="px-4 py-2 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-100 transition text-sm disabled:opacity-50"
                        >
                          {cancelLoading === booking._id ? 'Cancelling...' : 'Cancel'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserBookings;
