import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { BedDouble, CheckCircle2, Wrench, Clock, Users } from 'lucide-react';

const RecRoomStatus = () => {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [roomsRes, bookingsRes] = await Promise.all([
        api.get('/rooms'),
        api.get('/bookings')
      ]);
      setRooms(roomsRes.data);
      setBookings(bookingsRes.data);
    } catch (err) {
      console.error(err);
      showToast('Failed to load room data');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const toggleMaintenance = async (room) => {
    try {
      const newStatus = room.status === 'maintenance' ? 'available' : 'maintenance';
      await api.put(`/rooms/${room._id}`, { status: newStatus });
      showToast(`Room ${room.roomNumber} marked as ${newStatus}`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update room status');
    }
  };

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div></div>;

  const getStatusColor = (status) => {
    switch(status) {
      case 'available': return 'bg-emerald-50 border-emerald-200';
      case 'occupied': return 'bg-red-50 border-red-200';
      case 'checked-in': return 'bg-blue-50 border-blue-200';
      case 'maintenance': return 'bg-amber-50 border-amber-200';
      default: return 'bg-stone-50 border-stone-200';
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'available': return <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold flex items-center w-fit"><CheckCircle2 className="w-3 h-3 mr-1"/> Available</span>;
      case 'occupied': return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-bold flex items-center w-fit"><Users className="w-3 h-3 mr-1"/> Occupied</span>;
      case 'checked-in': return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold flex items-center w-fit"><Clock className="w-3 h-3 mr-1"/> Checked In</span>;
      case 'maintenance': return <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-lg text-xs font-bold flex items-center w-fit"><Wrench className="w-3 h-3 mr-1"/> Maintenance</span>;
      default: return null;
    }
  };

  const available = rooms.filter(r => r.status === 'available').length;
  const occupied = rooms.filter(r => r.status === 'occupied').length;
  const checkedIn = rooms.filter(r => r.status === 'checked-in').length;
  const maintenance = rooms.filter(r => r.status === 'maintenance').length;

  return (
    <div className="space-y-6 animate-fade-in">
      {toast && (
        <div className="fixed bottom-6 right-6 bg-stone-900 text-white px-6 py-3 rounded-lg shadow-2xl z-50 flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>{toast}</span>
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-stone-900">Room Status Matrix</h1>
        <p className="text-stone-500 mt-1">Real-time overview of all rooms.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-emerald-50 px-4 py-3 rounded-xl border border-emerald-100 flex justify-between items-center">
          <span className="text-emerald-700 font-bold text-sm uppercase">Available</span>
          <span className="text-2xl font-extrabold text-emerald-700">{available}</span>
        </div>
        <div className="bg-red-50 px-4 py-3 rounded-xl border border-red-100 flex justify-between items-center">
          <span className="text-red-700 font-bold text-sm uppercase">Occupied</span>
          <span className="text-2xl font-extrabold text-red-700">{occupied}</span>
        </div>
        <div className="bg-blue-50 px-4 py-3 rounded-xl border border-blue-100 flex justify-between items-center">
          <span className="text-blue-700 font-bold text-sm uppercase">Checked In</span>
          <span className="text-2xl font-extrabold text-blue-700">{checkedIn}</span>
        </div>
        <div className="bg-amber-50 px-4 py-3 rounded-xl border border-amber-100 flex justify-between items-center">
          <span className="text-amber-700 font-bold text-sm uppercase">Maintenance</span>
          <span className="text-2xl font-extrabold text-amber-700">{maintenance}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {rooms.map(room => {
          // Find current guest info if occupied or checked-in
          const currentBooking = bookings.find(b => 
            b.room?._id === room._id && 
            (b.status === 'active' || b.status === 'checked-in')
          );

          return (
            <div key={room._id} className={`p-4 rounded-2xl border-2 transition ${getStatusColor(room.status)}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-extrabold text-stone-900">{room.roomNumber}</h3>
                  <p className="text-stone-500 text-xs font-bold uppercase tracking-wider">{room.type}</p>
                </div>
                {getStatusBadge(room.status)}
              </div>

              <div className="min-h-[60px]">
                {(room.status === 'occupied' || room.status === 'checked-in') && currentBooking ? (
                  <div className="bg-white/60 p-2.5 rounded-lg border border-stone-200/50">
                    <p className="font-bold text-stone-900 text-sm">{currentBooking.guestName}</p>
                    <p className="text-xs text-stone-500 mt-0.5 font-medium flex items-center">
                      <LogOutIcon className="w-3 h-3 mr-1"/> {new Date(currentBooking.checkOut).toLocaleDateString()}
                    </p>
                  </div>
                ) : (
                  <div className="text-sm text-stone-400 font-medium h-full flex items-center">
                    {room.status === 'maintenance' ? 'Under Repair' : 'Ready for Guest'}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-stone-200/50 flex justify-end">
                {(room.status === 'available' || room.status === 'maintenance') && (
                  <button 
                    onClick={() => toggleMaintenance(room)}
                    className="text-xs font-bold px-3 py-1.5 rounded-lg border border-stone-300 text-stone-600 hover:bg-stone-100 transition shadow-sm bg-white"
                  >
                    {room.status === 'maintenance' ? 'Mark Available' : 'Set Maintenance'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Simple inline icon to avoid missing import
const LogOutIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
    <polyline points="16 17 21 12 16 7"></polyline>
    <line x1="21" y1="12" x2="9" y2="12"></line>
  </svg>
);

export default RecRoomStatus;
