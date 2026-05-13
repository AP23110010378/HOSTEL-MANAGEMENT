import { Link } from 'react-router-dom';
import { Users, BedDouble, ArrowRight } from 'lucide-react';

const RoomCard = ({ room }) => {
  return (
    <div className="glass-card overflow-hidden group hover:-translate-y-1 transition duration-300 flex flex-col h-full border border-slate-100 hover:border-brand-200">
      <div className="h-56 bg-slate-200 relative overflow-hidden">
        {room.images && room.images.length > 0 ? (
          <img 
            src={room.images[0]} 
            alt={room.type} 
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-slate-400">
            <BedDouble className="w-12 h-12 opacity-50" />
          </div>
        )}
        
        {/* Price Tag */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-lg border border-white/50">
          <span className="font-extrabold text-brand-600">${room.pricePerNight}</span>
          <span className="text-xs text-slate-500 font-medium"> / night</span>
        </div>

        {/* Status Tag */}
        <div className="absolute bottom-4 left-4">
          <span className={`px-3 py-1 text-xs font-bold rounded-md shadow-sm ${room.isAvailable ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
            {room.isAvailable ? 'Available' : 'Occupied'}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">{room.type} Room</h3>
          <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2.5 py-1 rounded-md border border-slate-200">
            Room {room.roomNumber}
          </span>
        </div>
        
        <p className="text-slate-500 text-sm mb-6 line-clamp-2 flex-grow">
          {room.description || 'Experience ultimate comfort and relaxation in our premium room designed for your perfect stay.'}
        </p>
        
        <div className="flex items-center text-sm text-slate-600 mb-6 space-x-6 border-t border-slate-100 pt-4">
          <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
            <Users className="w-4 h-4 text-brand-500" />
            <span className="font-medium">Sleeps {room.capacity}</span>
          </div>
        </div>

        <Link 
          to={`/rooms/${room._id}`}
          className="w-full bg-slate-50 hover:bg-brand-500 text-brand-600 hover:text-white font-bold py-3 rounded-xl transition duration-300 flex justify-center items-center space-x-2 border border-brand-100 hover:border-brand-500 group/btn"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default RoomCard;
