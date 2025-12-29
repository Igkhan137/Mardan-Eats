
import React from 'react';
import Layout from '../../components/Layout';
import { useApp } from '../../store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard: React.FC = () => {
  const { users, restaurants, riders, orders, toggleUserStatus, updateRestaurantStatus, updateRiderStatus } = useApp();

  const stats = [
    { label: 'Total Revenue', value: `$${orders.reduce((acc, o) => acc + o.total, 0).toFixed(2)}`, color: 'bg-green-100 text-green-700' },
    { label: 'Orders', value: orders.length, color: 'bg-blue-100 text-blue-700' },
    { label: 'Restaurants', value: restaurants.length, color: 'bg-orange-100 text-orange-700' },
    { label: 'Users', value: users.length, color: 'bg-purple-100 text-purple-700' },
  ];

  const chartData = [
    { name: 'Mon', sales: 400 },
    { name: 'Tue', sales: 700 },
    { name: 'Wed', sales: 500 },
    { name: 'Thu', sales: 900 },
    { name: 'Fri', sales: 1200 },
    { name: 'Sat', sales: 1500 },
    { name: 'Sun', sales: 1100 },
  ];

  return (
    <Layout title="System Overview">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((s, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm font-medium">{s.label}</p>
            <p className={`text-2xl font-bold mt-1`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-bold mb-4">Revenue Analytics</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#e11d48" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Restaurant Management */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center">
            <h3 className="font-bold">Pending Approval (Restaurants)</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {restaurants.map(res => (
                  <tr key={res.id} className="border-t">
                    <td className="p-4 font-medium">{res.name}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        res.status === 'APPROVED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {res.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <button 
                        onClick={() => updateRestaurantStatus(res.id, res.status === 'APPROVED' ? 'BLOCKED' : 'APPROVED')}
                        className={`text-xs font-bold px-3 py-1 rounded border ${
                          res.status === 'APPROVED' ? 'text-red-600 border-red-200' : 'text-green-600 border-green-200'
                        }`}
                      >
                        {res.status === 'APPROVED' ? 'Block' : 'Approve'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Management */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b">
            <h3 className="font-bold">Recent Customers</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.filter(u => u.role === 'CUSTOMER').map(u => (
                  <tr key={u.id} className="border-t">
                    <td className="p-4">
                      <p className="font-medium">{u.name}</p>
                      <p className="text-xs text-gray-400">{u.email}</p>
                    </td>
                    <td className="p-4">
                       <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        u.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <button 
                        onClick={() => toggleUserStatus(u.id)}
                        className="text-xs font-bold text-gray-600 underline"
                      >
                        {u.status === 'ACTIVE' ? 'Block' : 'Unblock'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
