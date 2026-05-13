import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { ShieldCheck, Mail, UserPlus, Trash2 } from 'lucide-react';

const AdminStaff = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const { data } = await api.get('/users');
      setStaff(data.filter(u => u.role === 'receptionist'));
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

  const handleCreateStaff = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      await api.post('/users/staff', { name, email, password, role: 'receptionist' });
      showToast('Receptionist account created successfully!');
      setName(''); setEmail(''); setPassword('');
      fetchStaff();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create staff account');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this staff member?')) {
      try {
        await api.delete(`/users/${id}`);
        showToast('Staff member removed');
        fetchStaff();
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete staff');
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

      <div>
        <h1 className="text-3xl font-bold text-stone-900">Manage Staff</h1>
        <p className="text-stone-500 mt-1">Create and manage receptionist accounts.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Creation Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
            <h2 className="text-xl font-bold text-stone-900 mb-6 flex items-center">
              <UserPlus className="w-5 h-5 mr-2 text-indigo-600" /> Add Receptionist
            </h2>
            <form onSubmit={handleCreateStaff} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Full Name</label>
                <input 
                  type="text" required value={name} onChange={e => setName(e.target.value)} 
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Email Address</label>
                <input 
                  type="email" required value={email} onChange={e => setEmail(e.target.value)} 
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Temporary Password</label>
                <input 
                  type="password" required minLength="6" value={password} onChange={e => setPassword(e.target.value)} 
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" 
                />
              </div>
              <button 
                type="submit" disabled={formLoading}
                className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/30 mt-4 disabled:opacity-70"
              >
                {formLoading ? 'Creating...' : 'Create Account'}
              </button>
            </form>
          </div>
        </div>

        {/* Staff List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-50 text-xs font-bold text-stone-500 uppercase tracking-wider border-b border-stone-200">
                  <th className="p-4 pl-6">Staff Member</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4 text-right pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {staff.length === 0 ? (
                  <tr><td colSpan="3" className="text-center py-12 text-stone-500">No receptionists found.</td></tr>
                ) : (
                  staff.map(member => (
                    <tr key={member._id} className="hover:bg-indigo-50/30 transition">
                      <td className="p-4 pl-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                            <ShieldCheck className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-stone-900">{member.name}</p>
                            <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Receptionist</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-stone-600 flex items-center h-full pt-6">
                        <Mail className="w-4 h-4 mr-2 text-stone-400" /> {member.email}
                      </td>
                      <td className="p-4 text-right pr-6">
                        <button 
                          onClick={() => handleDelete(member._id)}
                          className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Remove Staff"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminStaff;
