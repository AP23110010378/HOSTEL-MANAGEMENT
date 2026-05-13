import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { CalendarCheck, CheckCircle2, XCircle, Clock, CreditCard, Banknote, Landmark, Search, Filter } from 'lucide-react';

const RecBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  const [actionLoading, setActionLoading] = useState(null);
  
  // Payment Modal
  const [showPaymentModal, setShowPaymentModal] = useState(null); // stores booking obj
  const [paymentMethod, setPaymentMethod] = useState('cash');

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get('/bookings');
      // Sort newest first based on createdAt
      const sorted = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setBookings(sorted);
      setFilteredBookings(sorted);
    } catch (err) {
      console.error(err);
      showToast('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = bookings;
    if (statusFilter !== 'All') {
      result = result.filter(b => b.status === statusFilter.toLowerCase());
    }
    if (search) {
      const s = search.toLowerCase();
      result = result.filter(b => 
        b.bookingId.toLowerCase().includes(s) || 
        b.guestName.toLowerCase().includes(s) ||
        (b.room && b.room.roomNumber.toLowerCase().includes(s))
      );
    }
    setFilteredBookings(result);
  }, [search, statusFilter, bookings]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleStatusUpdate = async (id, newStatus, successMsg) => {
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

  const handlePayment = async (e) => {
    e.preventDefault();
    setActionLoading(showPaymentModal._id);
    try {
      await api.put(`/bookings/${showPaymentModal._id}/payment`, {
        paymentStatus: 'paid',
        paymentMethod
      });
      showToast(`Payment of ₹${showPaymentModal.totalPrice.toLocaleString('en-IN')} collected via ${paymentMethod.toUpperCase()}`);
      setShowPaymentModal(null);
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || 'Payment failed');
    } finally {
      setActionLoading(null);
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

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div></div>;

  return (
    <div className="space-y-6 animate-fade-in">
      {toast && (
        <div className="fixed bottom-6 right-6 bg-stone-900 text-white px-6 py-3 rounded-lg shadow-2xl z-50 flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>{toast}</span>
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-stone-900">Manage Bookings</h1>
        <p className="text-stone-500 mt-1">Approve reservations, manage payments, and handle check-ins.</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-orange-100 flex flex-wrap gap-4 items-center justify-between">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input 
            type="text" 
            placeholder="Search by ID, Guest, or Room..." 
            className="w-full pl-10 pr-4 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-stone-400" />
          <select 
            className="border border-stone-200 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium text-stone-700"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {['All', 'Pending', 'Active', 'Checked-in', 'Completed', 'Cancelled'].map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 text-xs font-bold text-stone-500 uppercase tracking-wider border-b border-stone-200">
                <th className="p-4">Booking ID</th>
                <th className="p-4">Guest Name</th>
                <th className="p-4">Room</th>
                <th className="p-4">Dates</th>
                <th className="p-4">Total & Payment</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-12 text-stone-500">
                    No bookings found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-orange-50/30 transition">
                    <td className="p-4 font-medium text-stone-900">{booking.bookingId}</td>
                    <td className="p-4 text-stone-800">{booking.guestName}</td>
                    <td className="p-4">
                      {booking.room ? (
                        <div>
                          <span className="font-bold text-stone-900">Room {booking.room.roomNumber}</span>
                          <span className="text-xs text-stone-500 block capitalize">{booking.room.type}</span>
                        </div>
                      ) : <span className="text-stone-400">N/A</span>}
                    </td>
                    <td className="p-4 text-sm text-stone-600">
                      <div><span className="text-stone-400 w-8 inline-block">In:</span> {new Date(booking.checkIn).toLocaleDateString()}</div>
                      <div><span className="text-stone-400 w-8 inline-block">Out:</span> {new Date(booking.checkOut).toLocaleDateString()}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-extrabold text-stone-900">₹{booking.totalPrice.toLocaleString('en-IN')}</div>
                      {booking.paymentStatus === 'paid' ? (
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-[10px] font-bold mt-1 inline-flex items-center uppercase tracking-wider">
                          Paid • {booking.paymentMethod}
                        </span>
                      ) : (
                        <span className="text-xs text-stone-400 mt-1 inline-block">Unpaid</span>
                      )}
                    </td>
                    <td className="p-4">
                      {getStatusBadge(booking.status)}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      
                      {booking.status === 'pending' && (
                        <>
                          <button onClick={() => handleStatusUpdate(booking._id, 'active', 'Booking Approved')} disabled={actionLoading === booking._id} className="px-3 py-1.5 bg-emerald-50 text-emerald-600 font-bold rounded-lg hover:bg-emerald-100 text-sm">
                            Approve
                          </button>
                          <button onClick={() => handleStatusUpdate(booking._id, 'cancelled', 'Booking Rejected')} disabled={actionLoading === booking._id} className="px-3 py-1.5 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-100 text-sm">
                            Reject
                          </button>
                        </>
                      )}

                      {booking.status === 'active' && (
                        <button onClick={() => handleStatusUpdate(booking._id, 'checked-in', 'Guest Checked-In')} disabled={actionLoading === booking._id} className="px-3 py-1.5 bg-blue-50 text-blue-600 font-bold rounded-lg hover:bg-blue-100 text-sm">
                          Check-In
                        </button>
                      )}

                      {booking.status === 'checked-in' && (
                        <>
                          {booking.paymentStatus === 'unpaid' && (
                            <button onClick={() => setShowPaymentModal(booking)} disabled={actionLoading === booking._id} className="px-3 py-1.5 bg-amber-50 text-amber-600 font-bold rounded-lg hover:bg-amber-100 text-sm mr-2">
                              Mark Paid
                            </button>
                          )}
                          <button onClick={() => handleStatusUpdate(booking._id, 'completed', 'Guest Checked-Out')} disabled={actionLoading === booking._id} className="px-3 py-1.5 bg-purple-50 text-purple-600 font-bold rounded-lg hover:bg-purple-100 text-sm">
                            Check-Out
                          </button>
                        </>
                      )}

                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl relative">
            <h3 className="text-2xl font-bold text-stone-900 mb-2">Process Payment</h3>
            <p className="text-stone-500 mb-6">Collect payment for booking {showPaymentModal.bookingId}</p>
            
            <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6 text-center">
              <p className="text-sm font-bold text-orange-800 uppercase tracking-wider mb-1">Amount Due</p>
              <p className="text-4xl font-extrabold text-orange-600">₹{showPaymentModal.totalPrice.toLocaleString('en-IN')}</p>
            </div>

            <form onSubmit={handlePayment} className="space-y-4">
              <label className="block text-sm font-bold text-stone-600 mb-2">Payment Method</label>
              <div className="grid grid-cols-3 gap-3">
                <button type="button" onClick={() => setPaymentMethod('cash')} className={`py-3 flex flex-col items-center justify-center rounded-xl border-2 transition ${paymentMethod === 'cash' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-stone-200 text-stone-500 hover:bg-stone-50'}`}>
                  <Banknote className="w-6 h-6 mb-1" />
                  <span className="text-xs font-bold uppercase">Cash</span>
                </button>
                <button type="button" onClick={() => setPaymentMethod('upi')} className={`py-3 flex flex-col items-center justify-center rounded-xl border-2 transition ${paymentMethod === 'upi' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-stone-200 text-stone-500 hover:bg-stone-50'}`}>
                  <Landmark className="w-6 h-6 mb-1" />
                  <span className="text-xs font-bold uppercase">UPI</span>
                </button>
                <button type="button" onClick={() => setPaymentMethod('card')} className={`py-3 flex flex-col items-center justify-center rounded-xl border-2 transition ${paymentMethod === 'card' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-stone-200 text-stone-500 hover:bg-stone-50'}`}>
                  <CreditCard className="w-6 h-6 mb-1" />
                  <span className="text-xs font-bold uppercase">Card</span>
                </button>
              </div>

              <div className="flex space-x-3 pt-6">
                <button type="button" onClick={() => setShowPaymentModal(null)} className="flex-1 px-4 py-3 border border-stone-200 text-stone-600 font-bold rounded-xl hover:bg-stone-50 transition">
                  Cancel
                </button>
                <button type="submit" disabled={actionLoading === showPaymentModal._id} className="flex-1 px-4 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition shadow-lg shadow-orange-600/30">
                  {actionLoading ? 'Processing...' : 'Confirm Paid'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecBookings;
