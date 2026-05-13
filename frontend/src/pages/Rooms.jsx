import { useState, useEffect } from 'react';
import api from '../api/axios';
import RoomCard from '../components/RoomCard';
import { Search } from 'lucide-react';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'available', 'occupied'

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const { data } = await api.get('/rooms');
        setRooms(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch rooms');
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  const filteredRooms = rooms.filter(room => {
    if (filter === 'available') return room.isAvailable;
    if (filter === 'occupied') return !room.isAvailable;
    return true;
  });

  if (loading) return (
    <div className="py-32 text-center flex flex-col items-center animate-fade-in">
      <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-500 rounded-full animate-spin mb-4"></div>
      <p className="text-xl font-bold text-slate-600">Discovering perfect rooms...</p>
    </div>
  );
  
  if (error) return (
    <div className="py-20 flex justify-center animate-fade-in">
      <div className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-xl font-medium max-w-lg text-center shadow-sm">
        {error}
      </div>
    </div>
  );

  return (
    <div className="py-12 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
        <div className="mb-6 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">Available Rooms</h1>
          <p className="text-lg text-slate-500 max-w-2xl">Find the perfect space for your stay. From private suites to comfortable dorms, we have everything you need.</p>
        </div>
        
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition ${filter === 'all' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}
          >
            All Rooms
          </button>
          <button 
            onClick={() => setFilter('available')}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition ${filter === 'available' ? 'bg-brand-500 text-white shadow-md' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}
          >
            Available
          </button>
          <button 
            onClick={() => setFilter('occupied')}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition ${filter === 'occupied' ? 'bg-amber-500 text-white shadow-md' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}
          >
            Occupied
          </button>
        </div>
      </div>

      {filteredRooms.length === 0 ? (
        <div className="glass-card p-16 text-center text-slate-500 flex flex-col items-center justify-center">
          <Search className="w-12 h-12 text-slate-300 mb-4" />
          <h3 className="text-xl font-bold text-slate-700 mb-2">No rooms found</h3>
          <p>We couldn't find any rooms matching your current filter. Try selecting a different category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredRooms.map(room => (
            <RoomCard key={room._id} room={room} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Rooms;
