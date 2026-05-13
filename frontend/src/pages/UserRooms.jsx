import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Search, Filter, DoorOpen, Users, DollarSign, Calendar, Bed, CheckCircle2, Clock, ShieldCheck, Info } from 'lucide-react';

const UserRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filters
  const [typeFilter, setTypeFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Booking Modal State
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [toast, setToast] = useState('');

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const [roomsRes, bookingsRes] = await Promise.all([
        api.get('/rooms?status=available'),
        api.get('/bookings/mybookings')
      ]);
      setRooms(roomsRes.data);
      setFilteredRooms(roomsRes.data);
      setMyBookings(bookingsRes.data.filter(b => b.status === 'pending' || b.status === 'active'));
    } catch (err) {
      setError('Failed to load rooms');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = rooms;
    if (typeFilter !== 'All') {
      result = result.filter(r => r.type === typeFilter.toLowerCase());
    }
    if (search) {
      result = result.filter(r => r.roomNumber.toLowerCase().includes(search.toLowerCase()));
    }
    if (minPrice) {
      result = result.filter(r => r.price >= Number(minPrice));
    }
    if (maxPrice) {
      result = result.filter(r => r.price <= Number(maxPrice));
    }
    setFilteredRooms(result);
  }, [typeFilter, search, minPrice, maxPrice, rooms]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleBookRoom = async (e) => {
    e.preventDefault();
    setBookingLoading(true);
    
    try {
      const checkInDate = new Date(checkIn);
      const checkOutDate = new Date(checkOut);
      const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
      const minStay = selectedRoom.minimumStay || 1;
      
      if (nights < minStay) {
        throw new Error(`Minimum stay for this room is ${minStay} night${minStay > 1 ? 's' : ''}`);
      }

      const totalPrice = nights * selectedRoom.price;

      await api.post('/bookings', {
        room: selectedRoom._id,
        guestName: userInfo.name,
        checkIn,
        checkOut,
        nights,
        totalPrice,
      });

      showToast(`Room booked! Awaiting receptionist approval`);
      setSelectedRoom(null);
      // Remove from available rooms list
      setRooms(rooms.filter(r => r._id !== selectedRoom._id));
      setCheckIn('');
      setCheckOut('');
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div></div>;

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-stone-900 text-white px-6 py-3 rounded-lg shadow-2xl z-50 animate-slide-up flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>{toast}</span>
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-stone-900">Available Rooms</h1>
        <p className="text-stone-500 mt-1">Browse and book your perfect room.</p>
      </div>

      {error && <div className="text-red-500 p-4 bg-red-50 rounded-lg">{error}</div>}

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-orange-100 flex flex-wrap gap-4 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input 
            type="text" 
            placeholder="Search room number..." 
            className="w-full pl-10 pr-4 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <select 
          className="border border-stone-200 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          {['All', 'Single', 'Double', 'Dormitory', 'Deluxe', 'Suite'].map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-stone-500 font-bold">₹</span>
          <input 
            type="number" 
            placeholder="Min" 
            className="w-20 border border-stone-200 rounded-lg py-2 px-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <span className="text-stone-400">-</span>
          <input 
            type="number" 
            placeholder="Max" 
            className="w-20 border border-stone-200 rounded-lg py-2 px-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      {/* Rooms Grid */}
      {filteredRooms.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-stone-100">
          <DoorOpen className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-stone-700">No rooms available</h3>
          <p className="text-stone-500">Try adjusting your filters or checking back later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map(room => {
            const bookingsForThisRoom = myBookings.filter(b => b.room?._id === room._id);
            return (
            <div key={room._id} className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-orange-100 overflow-hidden transition group">
              <div className="h-48 relative overflow-hidden group-hover:opacity-90 transition">
                <img 
                  src={`/images/${room.type}.png`} 
                  alt={`${room.type} room`} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = '/images/single.png'; // fallback
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur text-orange-700 text-xs font-bold rounded-full uppercase tracking-wider shadow-sm">
                    {room.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full shadow-sm">
                    Available
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-stone-900">Room {room.roomNumber}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-stone-500 text-xs flex items-center font-medium">
                        <Clock className="w-3 h-3 mr-1" /> {room.checkInTime} - {room.checkOutTime}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-orange-600">₹{room.price.toLocaleString('en-IN')}</span>
                    <span className="text-stone-400 text-[10px] font-bold uppercase block tracking-tighter">
                      / {room.type === 'dormitory' ? 'bed' : 'room'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="flex items-center text-xs font-bold text-stone-600 bg-stone-100 px-2 py-1.5 rounded-lg border border-stone-200">
                    <Bed className="w-3.5 h-3.5 mr-1.5 text-orange-500" />
                    {room.bedType}
                  </div>
                  <div className="flex items-center text-xs font-bold text-stone-600 bg-stone-100 px-2 py-1.5 rounded-lg border border-stone-200">
                    <Users className="w-3.5 h-3.5 mr-1.5 text-orange-500" />
                    {room.genderPreference}
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex flex-wrap gap-1">
                    {room.amenities.map(a => (
                      <span key={a} className="text-[10px] px-2 py-0.5 bg-orange-50 text-orange-700 rounded-full border border-orange-100 font-bold uppercase">{a}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-stone-400 uppercase tracking-wider mt-3 pt-3 border-t border-stone-100">
                    <span className="flex items-center"><ShieldCheck className="w-3 h-3 mr-1 text-green-500" /> {room.minimumStay} Night Min.</span>
                    <span>Total Beds: {room.totalBeds}</span>
                  </div>
                </div>

                {bookingsForThisRoom.length > 0 ? (
                  <button disabled className="w-full py-3 bg-amber-100 text-amber-700 rounded-xl font-bold transition shadow-sm cursor-not-allowed">
                    Booking Pending
                  </button>
                ) : (
                  <button 
                    onClick={() => setSelectedRoom(room)}
                    className="w-full py-3 bg-stone-900 text-white rounded-xl font-bold hover:bg-orange-600 transition duration-300 shadow-md group-hover:shadow-orange-600/20"
                  >
                    Book Now
                  </button>
                )}
              </div>
            </div>
            );
          })}
        </div>
      )}

      {/* Booking Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-400 rounded-bl-full -mr-10 -mt-10 opacity-10"></div>
            
            <h3 className="text-2xl font-bold text-stone-900 mb-2">Book Room {selectedRoom.roomNumber}</h3>
            <div className="bg-stone-50 rounded-2xl p-4 mb-6 border border-stone-100">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">{selectedRoom.type}</span>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">{selectedRoom.bedType}</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold text-stone-700">₹{selectedRoom.price.toLocaleString('en-IN')} / {selectedRoom.type === 'dormitory' ? 'bed' : 'room'}</span>
                <span className="text-[10px] font-bold text-stone-500 flex items-center"><Clock className="w-3 h-3 mr-1" /> {selectedRoom.checkInTime} - {selectedRoom.checkOutTime}</span>
              </div>
            </div>
            
            <form onSubmit={handleBookRoom} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-stone-600 mb-1">Guest Name</label>
                <input 
                  type="text" 
                  value={userInfo.name} 
                  disabled 
                  className="w-full px-4 py-2 bg-stone-100 border border-stone-200 rounded-xl text-stone-500 cursor-not-allowed"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Check In</label>
                  <input 
                    type="date" 
                    required 
                    min={new Date().toISOString().split('T')[0]}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-4 py-2 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none text-stone-800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Check Out</label>
                  <input 
                    type="date" 
                    required 
                    min={checkIn || new Date().toISOString().split('T')[0]}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-4 py-2 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none text-stone-800"
                  />
                </div>
              </div>

              {checkIn && checkOut && (
                <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-stone-600">Pricing Formula:</span>
                    <span className="font-bold text-stone-900 text-xs">
                      ₹{selectedRoom.price.toLocaleString('en-IN')} / {selectedRoom.type === 'dormitory' ? 'bed' : 'room'} × {Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))} nights
                    </span>
                  </div>
                  <div className="flex justify-between text-lg mt-2 pt-2 border-t border-orange-200">
                    <span className="font-bold text-stone-900">Total Price:</span>
                    <span className="font-extrabold text-orange-600">₹{(Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)) * selectedRoom.price).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="mt-3 p-2 bg-white rounded-lg border border-orange-100 flex items-start">
                    <Info className="w-3.5 h-3.5 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                    <p className="text-[10px] text-stone-500 font-medium leading-relaxed">
                      Payment is to be made at the counter during check-in. Minimum stay for this room is {selectedRoom.minimumStay} night(s).
                    </p>
                  </div>
                </div>
              )}

              <div className="flex space-x-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setSelectedRoom(null)}
                  className="flex-1 px-4 py-3 border border-stone-200 text-stone-600 font-bold rounded-xl hover:bg-stone-50 transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={bookingLoading}
                  className="flex-1 px-4 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition shadow-lg shadow-orange-600/30 disabled:opacity-70 flex justify-center items-center"
                >
                  {bookingLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : 'Confirm Booking'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserRooms;
