import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { User, Mail, Phone, Calendar } from 'lucide-react';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/users');
      setUsers(data.filter(u => u.role === 'user'));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div></div>;

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-stone-900">Registered Users</h1>
        <p className="text-stone-500 mt-1">View all registered guest accounts.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 text-xs font-bold text-stone-500 uppercase tracking-wider border-b border-stone-200">
              <th className="p-4 pl-6">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Joined On</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {users.length === 0 ? (
              <tr><td colSpan="4" className="text-center py-12 text-stone-500">No users found.</td></tr>
            ) : (
              users.map(user => (
                <tr key={user._id} className="hover:bg-indigo-50/30 transition">
                  <td className="p-4 pl-6 font-bold text-stone-900">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mr-3">
                        <User className="w-4 h-4" />
                      </div>
                      {user.name}
                    </div>
                  </td>
                  <td className="p-4 text-stone-600">
                    <div className="flex items-center">
                      <Mail className="w-4 h-4 mr-2 text-stone-400" /> {user.email}
                    </div>
                  </td>
                  <td className="p-4 text-stone-600">
                    {user.phone ? (
                      <div className="flex items-center"><Phone className="w-4 h-4 mr-2 text-stone-400" /> {user.phone}</div>
                    ) : 'N/A'}
                  </td>
                  <td className="p-4 text-stone-600">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-stone-400" /> {new Date(user.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
