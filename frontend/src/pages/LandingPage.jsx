import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Wifi, Shield, Coffee } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-orange-50 font-sans text-stone-800">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-orange-100 px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-orange-600 tracking-tight">StayHub</div>
        <div className="flex gap-4">
          <Link to="/login" className="px-5 py-2 text-orange-700 font-medium hover:text-orange-900 transition">Log In</Link>
          <Link to="/register" className="px-5 py-2 bg-orange-600 text-white rounded-full font-medium hover:bg-orange-700 shadow-md hover:shadow-lg transition">Book Now</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-8">
          <h1 className="text-5xl md:text-7xl font-extrabold text-stone-900 leading-tight">
            Your Premium <br/><span className="text-orange-600">Hostel Experience</span>
          </h1>
          <p className="text-xl text-stone-600 max-w-lg leading-relaxed">
            Discover a perfect blend of comfort, community, and aesthetics. Whether you're a solo traveler or with friends, StayHub is your home away from home.
          </p>
          <div className="flex gap-4 pt-4">
            <Link to="/register" className="px-8 py-4 bg-orange-600 text-white rounded-full font-bold text-lg hover:bg-orange-700 shadow-xl hover:shadow-orange-600/30 transition flex items-center gap-2 group">
              Explore Rooms <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </Link>
          </div>
        </div>
        <div className="flex-1 relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-400 to-amber-300 rounded-3xl transform rotate-3 scale-105 opacity-20"></div>
          <img src="/images/hero.png" alt="Hostel Facade" className="relative rounded-3xl shadow-2xl object-cover w-full h-[500px]" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Why Choose StayHub?</h2>
            <p className="text-stone-500 text-lg">We provide world-class amenities for a comfortable stay.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: MapPin, title: "Prime Location", desc: "Situated in the heart of the city." },
              { icon: Wifi, title: "Free High-Speed WiFi", desc: "Stay connected anywhere." },
              { icon: Shield, title: "24/7 Security", desc: "Safe and secure environment." },
              { icon: Coffee, title: "Cafe & Lounge", desc: "Relax and meet new people." }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-orange-50 border border-orange-100 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-stone-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Showcase */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-stone-900 mb-4">Our Accommodations</h2>
          <p className="text-stone-500 text-lg">Aesthetic rooms designed for your ultimate comfort.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Single Room */}
          <div className="group relative rounded-3xl overflow-hidden shadow-xl">
            <img src="/images/single.png" alt="Single Room" className="w-full h-[400px] object-cover group-hover:scale-105 transition duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-3xl font-bold text-white mb-2">Private Single Room</h3>
              <p className="text-white/80 mb-4">Cozy, modern, and perfectly private. Ideal for solo travelers.</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-orange-400">₹800 <span className="text-sm font-normal text-white/60">/ room</span></span>
                <Link to="/register" className="px-6 py-2 bg-white text-stone-900 rounded-full font-bold hover:bg-orange-50 transition">Book Now</Link>
              </div>
            </div>
          </div>
          {/* Dormitory */}
          <div className="group relative rounded-3xl overflow-hidden shadow-xl">
            <img src="/images/dorm.png" alt="Dorm Room" className="w-full h-[400px] object-cover group-hover:scale-105 transition duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-3xl font-bold text-white mb-2">Premium Dormitory</h3>
              <p className="text-white/80 mb-4">Share experiences, not comfort. Sleek bunk beds with lockers.</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-orange-400">₹400 <span className="text-sm font-normal text-white/60">/ bed</span></span>
                <Link to="/register" className="px-6 py-2 bg-white text-stone-900 rounded-full font-bold hover:bg-orange-50 transition">Book Now</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 py-12 px-6 text-center text-stone-400">
        <div className="text-2xl font-bold text-orange-500 mb-4">StayHub</div>
        <p>&copy; 2026 StayHub Premium Hostels. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
