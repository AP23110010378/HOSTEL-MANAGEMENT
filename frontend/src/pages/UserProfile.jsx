import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { User, Mail, Phone, Calendar as CalendarIcon, Shield, Lock, CreditCard, BedDouble, CheckCircle2 } from 'lucide-react';

const UserProfile = () => {
  const [userInfo, setUserInfo] = useState(JSON.parse(localStorage.getItem('userInfo')) || {});
  const [stats, setStats] = useState({ totalBookings: 0, completedStays: 0, totalSpent: 0 });
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  // Profile Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(userInfo.name || '');
  const [phone, setPhone] = useState(userInfo.phone || '');
  const [profileLoading, setProfileLoading] = useState(false);

  // Password State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdLoading, setPwdLoading] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/bookings/mybookings');
      const completed = data.filter(b => b.status === 'completed');
      const spent = completed.reduce((sum, b) => sum + b.totalPrice, 0);
      
      setStats({
        totalBookings: data.length,
        completedStays: completed.length,
        totalSpent: spent
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    try {
      const { data } = await api.put('/users/profile', { name, phone });
      localStorage.setItem('userInfo', JSON.stringify(data));
      setUserInfo(data);
      setIsEditing(false);
      showToast('Profile updated successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      return alert('Passwords do not match');
    }
    setPwdLoading(true);
    try {
      await api.put('/users/change-password', { currentPassword, newPassword });
      showToast('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPwdLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div></div>;

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-stone-900 text-white px-6 py-3 rounded-lg shadow-2xl z-50 animate-slide-up flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>{toast}</span>
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-stone-900">My Profile</h1>
        <p className="text-stone-500 mt-1">Manage your account settings and view statistics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Profile & Stats */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Profile Section */}
          <div className="bg-white rounded-3xl shadow-sm border border-orange-100 overflow-hidden relative">
            <div className="h-24 bg-gradient-to-r from-orange-400 to-amber-300"></div>
            <div className="px-8 pb-8 relative">
              <div className="w-24 h-24 bg-white rounded-full p-2 absolute -top-12 shadow-lg border border-orange-50">
                <div className="w-full h-full bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                  <User className="w-10 h-10" />
                </div>
              </div>
              
              <div className="pt-16 flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-stone-900">{userInfo.name}</h2>
                  <div className="flex items-center space-x-2 text-stone-500 mt-1 text-sm">
                    <Shield className="w-4 h-4 text-orange-500" />
                    <span className="capitalize">{userInfo.role} Account</span>
                  </div>
                </div>
                <button 
                  onClick={() => setIsEditing(!isEditing)}
                  className="px-5 py-2 text-orange-600 bg-orange-50 font-bold rounded-lg hover:bg-orange-100 transition"
                >
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>

              {isEditing ? (
                <form onSubmit={handleUpdateProfile} className="mt-8 space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-stone-600 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-600 mb-1">Phone Number</label>
                    <input 
                      type="text" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={profileLoading}
                    className="px-6 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition w-full mt-4"
                  >
                    {profileLoading ? 'Saving...' : 'Save Changes'}
                  </button>
                </form>
              ) : (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3 text-stone-600">
                    <Mail className="w-5 h-5 text-stone-400" />
                    <div>
                      <p className="text-xs text-stone-400 uppercase tracking-wider font-bold">Email</p>
                      <p className="font-medium">{userInfo.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 text-stone-600">
                    <Phone className="w-5 h-5 text-stone-400" />
                    <div>
                      <p className="text-xs text-stone-400 uppercase tracking-wider font-bold">Phone</p>
                      <p className="font-medium">{userInfo.phone || 'Not provided'}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Password Section */}
          <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-8">
            <h3 className="text-xl font-bold text-stone-900 mb-6 flex items-center">
              <Lock className="w-5 h-5 mr-2 text-stone-400" /> Change Password
            </h3>
            <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
              <div>
                <label className="block text-sm font-bold text-stone-600 mb-1">Current Password</label>
                <input 
                  type="password" 
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-600 mb-1">New Password</label>
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:outline-none"
                  required minLength="6"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-600 mb-1">Confirm New Password</label>
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:outline-none"
                  required minLength="6"
                />
              </div>
              <button 
                type="submit" 
                disabled={pwdLoading}
                className="px-6 py-3 bg-stone-900 text-white font-bold rounded-xl hover:bg-stone-800 transition shadow-lg w-full mt-2"
              >
                {pwdLoading ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Stats */}
        <div className="space-y-6">
          <div className="bg-orange-600 rounded-3xl shadow-lg p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full opacity-10 -mr-10 -mt-10 blur-xl"></div>
            <h3 className="text-lg font-bold mb-6 flex items-center">
              <CreditCard className="w-5 h-5 mr-2 opacity-80" /> Booking Summary
            </h3>
            
            <div className="space-y-6 relative z-10">
              <div>
                <p className="text-orange-200 text-sm font-medium uppercase tracking-wider">Total Spent</p>
                <p className="text-4xl font-extrabold mt-1">₹{stats.totalSpent.toLocaleString('en-IN')}</p>
              </div>
              <div className="w-full h-px bg-orange-500/50"></div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-orange-200 text-sm font-medium uppercase tracking-wider">Total Bookings</p>
                  <p className="text-2xl font-bold mt-1 flex items-center">
                    <CalendarIcon className="w-5 h-5 mr-2 opacity-80" /> {stats.totalBookings}
                  </p>
                </div>
                <div>
                  <p className="text-orange-200 text-sm font-medium uppercase tracking-wider">Completed</p>
                  <p className="text-2xl font-bold mt-1 flex items-center">
                    <CheckCircle2 className="w-5 h-5 mr-2 opacity-80" /> {stats.completedStays}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserProfile;
