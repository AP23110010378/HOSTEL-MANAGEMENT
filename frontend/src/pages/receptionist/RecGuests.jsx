import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Search, UserCircle, Phone, Mail, History, ChevronDown, ChevronUp } from 'lucide-react';

const RecGuests = () => {
  const [guests, setGuests] = useState([]);
  const [filteredGuests, setFilteredGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expandedGuestId, setExpandedGuestId] = useState(null);

  useEffect(() => {
    fetchGuests();
  }, []);

  const fetchGuests = async () => {
    try {
      const { data } = await api.get('/bookings');
      
      // Group bookings by user
      const guestMap = {};
      
      data.forEach(booking => {
        if (!booking.user) return; // Skip walk-ins without accounts for this view
        
        const userId = booking.user._id;
        if (!guestMap[userId]) {
          guestMap[userId] = {
            id: userId,
            name: booking.user.name,
            email: booking.user.email,
            phone: booking.user.phone || 'N/A',
            bookings: [],
            totalBookings: 0,
            lastStay: null,
            currentStatus: 'None'
          };
        }
        
        guestMap[userId].bookings.push(booking);
        guestMap[userId].totalBookings += 1;
        
        // Determine last stay
        if (booking.status === 'completed') {
          const checkoutDate = new Date(booking.checkOut);
          if (!guestMap[userId].lastStay || checkoutDate > new Date(guestMap[userId].lastStay)) {
            guestMap[userId].lastStay = checkoutDate.toISOString();
          }
        }
        
        // Determine current status
        if (booking.status === 'checked-in') guestMap[userId].currentStatus = 'Checked-in';
        else if (booking.status === 'active' && guestMap[userId].currentStatus !== 'Checked-in') guestMap[userId].currentStatus = 'Incoming';
        else if (booking.status === 'pending' && guestMap[userId].currentStatus === 'None') guestMap[userId].currentStatus = 'Pending Approval';
      });

      const guestArray = Object.values(guestMap);
      setGuests(guestArray);
      setFilteredGuests(guestArray);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (search) {
      const s = search.toLowerCase();
      setFilteredGuests(guests.filter(g => 
        g.name.toLowerCase().includes(s) || 
        g.email.toLowerCase().includes(s) ||
        g.phone.includes(s)
      ));
    } else {
      setFilteredGuests(guests);
    }
  }, [search, guests]);

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div></div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-stone-900">Guest Directory</h1>
        <p className="text-stone-500 mt-1">Search guests and view their booking history.</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-orange-100 flex items-center">
        <div className="relative w-full max-w-md">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input 
            type="text" 
            placeholder="Search by name, email, or phone..." 
            className="w-full pl-10 pr-4 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 text-xs font-bold text-stone-500 uppercase tracking-wider border-b border-stone-200">
              <th className="p-4 pl-6">Guest Name</th>
              <th className="p-4">Contact Info</th>
              <th className="p-4 text-center">Total Bookings</th>
              <th className="p-4">Last Stay</th>
              <th className="p-4">Current Status</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {filteredGuests.length === 0 ? (
              <tr><td colSpan="6" className="text-center py-12 text-stone-500">No guests found.</td></tr>
            ) : (
              filteredGuests.map(guest => (
                <React.Fragment key={guest.id}>
                  <tr 
                    onClick={() => setExpandedGuestId(expandedGuestId === guest.id ? null : guest.id)}
                    className="hover:bg-orange-50/30 transition cursor-pointer"
                  >
                    <td className="p-4 pl-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                          <UserCircle className="w-6 h-6" />
                        </div>
                        <span className="font-bold text-stone-900">{guest.name}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center text-sm text-stone-600 mb-1"><Mail className="w-3.5 h-3.5 mr-1.5 text-stone-400"/> {guest.email}</div>
                      <div className="flex items-center text-sm text-stone-600"><Phone className="w-3.5 h-3.5 mr-1.5 text-stone-400"/> {guest.phone}</div>
                    </td>
                    <td className="p-4 text-center font-extrabold text-stone-900">{guest.totalBookings}</td>
                    <td className="p-4 text-sm text-stone-600">{guest.lastStay ? new Date(guest.lastStay).toLocaleDateString() : 'No completed stays'}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        guest.currentStatus === 'Checked-in' ? 'bg-purple-100 text-purple-700' :
                        guest.currentStatus === 'Incoming' ? 'bg-blue-100 text-blue-700' :
                        guest.currentStatus === 'Pending Approval' ? 'bg-amber-100 text-amber-700' :
                        'bg-stone-100 text-stone-500'
                      }`}>
                        {guest.currentStatus}
                      </span>
                    </td>
                    <td className="p-4 text-right text-stone-400">
                      {expandedGuestId === guest.id ? <ChevronUp className="w-5 h-5 inline" /> : <ChevronDown className="w-5 h-5 inline" />}
                    </td>
                  </tr>
                  
                  {/* Expanded History */}
                  {expandedGuestId === guest.id && (
                    <tr className="bg-stone-50/50">
                      <td colSpan="6" className="p-6">
                        <h4 className="font-bold text-stone-900 mb-3 flex items-center text-sm uppercase tracking-wider">
                          <History className="w-4 h-4 mr-2 text-orange-500" /> Booking History
                        </h4>
                        <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
                          <table className="w-full text-sm text-left">
                            <thead className="bg-stone-100/50 text-stone-500 text-xs uppercase font-bold">
                              <tr>
                                <th className="px-4 py-2">ID</th>
                                <th className="px-4 py-2">Room</th>
                                <th className="px-4 py-2">Dates</th>
                                <th className="px-4 py-2">Total</th>
                                <th className="px-4 py-2">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-100">
                              {guest.bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map(b => (
                                <tr key={b._id}>
                                  <td className="px-4 py-3 text-stone-500">{b.bookingId}</td>
                                  <td className="px-4 py-3 font-medium text-stone-900">Room {b.room?.roomNumber}</td>
                                  <td className="px-4 py-3 text-stone-600">{new Date(b.checkIn).toLocaleDateString()} - {new Date(b.checkOut).toLocaleDateString()}</td>
                                  <td className="px-4 py-3 font-bold text-stone-900">₹{b.totalPrice.toLocaleString('en-IN')}</td>
                                  <td className="px-4 py-3">
                                    <span className="capitalize text-xs font-bold text-stone-500">{b.status}</span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecGuests;
