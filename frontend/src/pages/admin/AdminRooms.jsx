import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Plus, Edit2, Trash2, Building, AlertCircle } from 'lucide-react';

const AdminRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState('');
  
  const [formData, setFormData] = useState({
    roomNumber: '',
    type: 'single',
    price: '',
    capacity: 1,
    floor: 1,
    status: 'available',
    amenities: '',
    bedType: 'single bed',
    genderPreference: 'mixed',
    checkInTime: '12:00 PM',
    checkOutTime: '11:00 AM',
    minimumStay: 1,
    totalBeds: 1
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const { data } = await api.get('/rooms');
      setRooms(data);
    } catch (err) {
      showToast('Failed to fetch rooms');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleOpenModal = (room = null) => {
    if (room) {
      setFormData({
        roomNumber: room.roomNumber,
        type: room.type,
        price: room.price,
        capacity: room.capacity,
        floor: room.floor,
        status: room.status,
        amenities: room.amenities.join(', '),
        bedType: room.bedType || 'single bed',
        genderPreference: room.genderPreference || 'mixed',
        checkInTime: room.checkInTime || '12:00 PM',
        checkOutTime: room.checkOutTime || '11:00 AM',
        minimumStay: room.minimumStay || 1,
        totalBeds: room.totalBeds || room.capacity
      });
      setEditId(room._id);
    } else {
      setFormData({
        roomNumber: '',
        type: 'single',
        price: '',
        capacity: 1,
        floor: 1,
        status: 'available',
        amenities: '',
        bedType: 'single bed',
        genderPreference: 'mixed',
        checkInTime: '12:00 PM',
        checkOutTime: '11:00 AM',
        minimumStay: 1,
        totalBeds: 1
      });
      setEditId(null);
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        amenities: formData.amenities.split(',').map(a => a.trim()).filter(a => a)
      };

      if (editId) {
        await api.put(`/rooms/${editId}`, payload);
        showToast('Room updated successfully');
      } else {
        await api.post('/rooms', payload);
        showToast('Room added successfully');
      }
      setShowModal(false);
      fetchRooms();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save room');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      try {
        await api.delete(`/rooms/${id}`);
        showToast('Room deleted successfully');
        fetchRooms();
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete room');
      }
    }
  };

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div></div>;

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      {toast && (
        <div className="fixed bottom-6 right-6 bg-stone-900 text-white px-6 py-3 rounded-lg shadow-2xl z-50 flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>{toast}</span>
        </div>
      )}

      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Manage Rooms</h1>
          <p className="text-stone-500 mt-1">Add, edit, or remove hostel rooms.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition flex items-center shadow-lg shadow-indigo-600/30"
        >
          <Plus className="w-5 h-5 mr-1" /> Add New Room
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 text-xs font-bold text-stone-500 uppercase tracking-wider border-b border-stone-200">
              <th className="p-4 pl-6">Room</th>
              <th className="p-4">Type</th>
              <th className="p-4">Bed Type</th>
              <th className="p-4">Gender</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right pr-6">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {rooms.length === 0 ? (
              <tr><td colSpan="7" className="text-center py-12 text-stone-500">No rooms found.</td></tr>
            ) : (
              rooms.map(room => (
                <tr key={room._id} className="hover:bg-indigo-50/30 transition">
                  <td className="p-4 pl-6 font-bold text-stone-900 flex items-center">
                    <Building className="w-4 h-4 mr-2 text-indigo-400" />
                    {room.roomNumber}
                  </td>
                  <td className="p-4 text-stone-600 capitalize">{room.type}</td>
                  <td className="p-4 text-stone-600 capitalize text-xs font-medium">{room.bedType}</td>
                  <td className="p-4 text-stone-600 capitalize text-xs font-medium">{room.genderPreference}</td>
                  <td className="p-4">
                    <div className="flex flex-col">
                      <span className="font-extrabold text-stone-900">₹{room.price.toLocaleString('en-IN')}</span>
                      <span className="text-[10px] text-stone-400 font-bold uppercase">per {room.type === 'dormitory' ? 'bed' : 'room'}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      room.status === 'available' ? 'bg-emerald-100 text-emerald-700' :
                      room.status === 'occupied' ? 'bg-red-100 text-red-700' :
                      room.status === 'checked-in' ? 'bg-blue-100 text-blue-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {room.status}
                    </span>
                  </td>
                  <td className="p-4 text-right pr-6 space-x-2">
                    <button onClick={() => handleOpenModal(room)} className="p-2 text-stone-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(room._id)} className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl relative">
            <h3 className="text-2xl font-bold text-stone-900 mb-6">{editId ? 'Edit Room' : 'Add New Room'}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Room Number</label>
                  <input type="text" required value={formData.roomNumber} onChange={e => setFormData({...formData, roomNumber: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Room Type</label>
                  <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                    <option value="single">Single</option>
                    <option value="double">Double</option>
                    <option value="dormitory">Dormitory</option>
                    <option value="deluxe">Deluxe</option>
                    <option value="suite">Suite</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Bed Type</label>
                  <select value={formData.bedType} onChange={e => setFormData({...formData, bedType: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                    <option value="bunk bed">Bunk Bed</option>
                    <option value="single bed">Single Bed</option>
                    <option value="double bed">Double Bed</option>
                    <option value="shared dorm">Shared Dorm</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Gender Pref.</label>
                  <select value={formData.genderPreference} onChange={e => setFormData({...formData, genderPreference: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                    <option value="mixed">Mixed</option>
                    <option value="male only">Male Only</option>
                    <option value="female only">Female Only</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Total Beds</label>
                  <input type="number" required value={formData.totalBeds} onChange={e => setFormData({...formData, totalBeds: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Capacity</label>
                  <input type="number" required value={formData.capacity} onChange={e => setFormData({...formData, capacity: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Floor</label>
                  <input type="text" required value={formData.floor} onChange={e => setFormData({...formData, floor: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Price (₹)</label>
                  <input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Check-In</label>
                  <input type="text" value={formData.checkInTime} onChange={e => setFormData({...formData, checkInTime: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Check-Out</label>
                  <input type="text" value={formData.checkOutTime} onChange={e => setFormData({...formData, checkOutTime: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Status</label>
                  <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                    <option value="available">Available</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="occupied">Occupied</option>
                    <option value="checked-in">Checked In</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-600 mb-1">Min Stay (Nights)</label>
                  <input type="number" required value={formData.minimumStay} onChange={e => setFormData({...formData, minimumStay: e.target.value})} className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-600 mb-1">Amenities (comma separated)</label>
                <input type="text" value={formData.amenities} onChange={e => setFormData({...formData, amenities: e.target.value})} placeholder="WiFi, AC, TV..." className="w-full px-4 py-2 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>

              <div className="flex space-x-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 border border-stone-200 text-stone-600 font-bold rounded-xl hover:bg-stone-50 transition">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/30">Save Room</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminRooms;
