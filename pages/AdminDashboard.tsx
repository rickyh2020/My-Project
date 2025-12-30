
import React, { useState } from 'react';
import SummaryCards from '../components/Dashboard/SummaryCards';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'revenue' | 'content'>('users');

  const stats = [
    { name: 'Total Users', value: '1,248', icon: '👥', color: 'bg-blue-500' },
    { name: 'Monthly MRR', value: '$84,200', icon: '💰', color: 'bg-emerald-500' },
    { name: 'Active Tickets', value: '12', icon: '🎫', color: 'bg-amber-500' },
    { name: 'New Signups', value: '+42', icon: '📈', color: 'bg-purple-500' },
  ];

  const mockUsers = [
    { id: 1, name: 'Alice Smith', email: 'alice@design.com', plan: 'Professional', status: 'Active' },
    { id: 2, name: 'Bob Johnson', email: 'bob@builders.org', plan: 'Starter', status: 'Pending' },
    { id: 3, name: 'Charlie Davis', email: 'charlie@enterprise.io', plan: 'Enterprise', status: 'Active' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 hidden lg:block pt-24">
        <div className="px-6 py-4">
          <nav className="space-y-2">
            {[
              { id: 'users', label: 'User Management', icon: '👤' },
              { id: 'revenue', label: 'Revenue Analytics', icon: '📊' },
              { id: 'content', label: 'CMS / Content', icon: '📝' },
              { id: 'settings', label: 'Global Settings', icon: '⚙️' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-medium ${
                  activeTab === item.id ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 pt-24 max-w-7xl">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900">Admin Command Center</h1>
          <p className="text-gray-500 mt-1">Global platform overview and client management.</p>
        </div>

        {/* Global Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{stat.icon}</span>
                <span className={`h-2 w-2 rounded-full ${stat.color} animate-pulse`}></span>
              </div>
              <p className="text-sm font-medium text-gray-500">{stat.name}</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">
              {activeTab === 'users' ? 'Recent Client Signups' : activeTab === 'revenue' ? 'Earnings Report' : 'CMS Editor'}
            </h2>
            <div className="flex space-x-2">
              <input type="text" placeholder="Search..." className="px-4 py-2 bg-gray-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-100" />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold">Export PDF</button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold">
                <tr>
                  <th className="px-8 py-4">Client Name</th>
                  <th className="px-8 py-4">Email</th>
                  <th className="px-8 py-4">Subscription Plan</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {mockUsers.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-5 text-sm font-bold text-gray-900">{user.name}</td>
                    <td className="px-8 py-5 text-sm text-gray-500">{user.email}</td>
                    <td className="px-8 py-5 text-sm">
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg font-bold">{user.plan}</span>
                    </td>
                    <td className="px-8 py-5 text-sm">
                      <span className={`flex items-center ${user.status === 'Active' ? 'text-green-600' : 'text-amber-600'}`}>
                        <span className={`h-1.5 w-1.5 rounded-full mr-2 ${user.status === 'Active' ? 'bg-green-600' : 'bg-amber-600'}`}></span>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-sm">
                      <button className="text-blue-600 font-bold hover:underline mr-4">Edit</button>
                      <button className="text-red-500 font-bold hover:underline">Suspend</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
