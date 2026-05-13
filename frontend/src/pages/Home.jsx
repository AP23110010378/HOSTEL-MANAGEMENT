import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Clock } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col items-center animate-fade-in overflow-hidden">
      {/* Hero Section */}
      <section className="w-full py-20 lg:py-32 flex flex-col items-center text-center relative">
        <div className="inline-flex items-center space-x-2 bg-brand-50 border border-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-8 animate-slide-up">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500"></span>
          </span>
          <span>Premium Rooms Available Now</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight max-w-4xl mb-6 animate-slide-up" style={{animationDelay: '100ms'}}>
          Stay in comfort, <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-indigo-600">
            Book with ease.
          </span>
        </h1>
        
        <p className="text-xl text-slate-500 max-w-2xl mb-10 animate-slide-up" style={{animationDelay: '200ms'}}>
          Experience the finest hostel accommodations. Seamlessly browse, book, and manage your stays with our premium management platform.
        </p>
        
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 animate-slide-up" style={{animationDelay: '300ms'}}>
          <Link 
            to="/rooms" 
            className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition duration-300 flex items-center justify-center space-x-2 shadow-xl shadow-slate-900/20 group border border-transparent hover:border-slate-700"
          >
            <span>Explore Rooms</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            to="/register" 
            className="bg-white text-slate-800 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 hover:border-slate-300 transition duration-300 flex items-center justify-center shadow-sm"
          >
            Create an Account
          </Link>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="w-full max-w-6xl py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 group hover:-translate-y-1 transition duration-300 cursor-default">
            <div className="w-14 h-14 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300 shadow-sm border border-brand-100">
              <Star className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Premium Quality</h3>
            <p className="text-slate-500 leading-relaxed">Every room is verified to meet our highest standards of cleanliness and comfort.</p>
          </div>
          
          <div className="glass-card p-8 group hover:-translate-y-1 transition duration-300 cursor-default relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-bl-full -mr-16 -mt-16 opacity-10 transition duration-500 group-hover:scale-150"></div>
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300 shadow-sm border border-indigo-100 relative z-10">
              <Shield className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 relative z-10">Secure Booking</h3>
            <p className="text-slate-500 leading-relaxed relative z-10">Your personal data and payments are protected with enterprise-grade security.</p>
          </div>
          
          <div className="glass-card p-8 group hover:-translate-y-1 transition duration-300 cursor-default">
            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300 shadow-sm border border-amber-100">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Instant Confirmation</h3>
            <p className="text-slate-500 leading-relaxed">No waiting around. Book your room and receive immediate confirmation of your stay.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
