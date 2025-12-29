
import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { useApp } from '../../store';
import { OrderStatus, MenuItem } from '../../types';

const RestaurantDashboard: React.FC = () => {
  const { restaurants, orders, updateOrderStatus, addMenuItem } = useApp();
  const myRes = restaurants[0]; // Simulation: Picking first one as owner
  const myOrders = orders.filter(o => o.restaurantId === myRes.id);
  const [activeTab, setActiveTab] = useState<'ORDERS' | 'MENU'>('ORDERS');
  
  const [newItem, setNewItem] = useState<Omit<MenuItem, 'id'>>({
    name: '',
    description: '',
    price: 0,
    category: 'Main',
    image: 'https://picsum.photos/seed/newitem/200/200',
    isVeg: true,
    available: true
  });

  const handleAddItem = () => {
    if (!newItem.name || newItem.price <= 0) return;
    addMenuItem(myRes.id, newItem);
    setNewItem({
      name: '',
      description: '',
      price: 0,
      category: 'Main',
      image: 'https://picsum.photos/seed/newitem/200/200',
      isVeg: true,
      available: true
    });
  };

  return (
    <Layout title={`${myRes.name} Dashboard`}>
      <div className="flex gap-4 mb-8">
        <button 
          onClick={() => setActiveTab('ORDERS')}
          className={`px-6 py-2 rounded-lg font-bold transition ${activeTab === 'ORDERS' ? 'bg-rose-600 text-white shadow-lg' : 'bg-white border text-gray-600'}`}
        >
          Active Orders ({myOrders.filter(o => o.status !== OrderStatus.DELIVERED).length})
        </button>
        <button 
          onClick={() => setActiveTab('MENU')}
          className={`px-6 py-2 rounded-lg font-bold transition ${activeTab === 'MENU' ? 'bg-rose-600 text-white shadow-lg' : 'bg-white border text-gray-600'}`}
        >
          Menu Management
        </button>
      </div>

      {activeTab === 'ORDERS' ? (
        <div className="grid grid-cols-1 gap-4">
          {myOrders.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-2xl border border-dashed">
              <p className="text-gray-400">No orders yet. Keep the stove hot!</p>
            </div>
          ) : (
            myOrders.map(order => (
              <div key={order.id} className="bg-white p-6 rounded-xl shadow-sm border flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-lg">Order #{order.id.slice(-6)}</h4>
                      <p className="text-sm text-gray-500">Customer: {order.customerName}</p>
                    </div>
                    <span className="text-xs font-bold px-2 py-1 bg-gray-100 rounded uppercase tracking-widest">{order.status}</span>
                  </div>
                  <div className="space-y-1 mb-4">
                    {order.items.map((item, idx) => (
                      <p key={idx} className="text-sm">
                        <span className="font-bold">{item.quantity}x</span> {item.name}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="md:w-48 flex flex-col justify-between items-end border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6">
                  <p className="text-xl font-bold text-rose-600">${order.total.toFixed(2)}</p>
                  <div className="flex flex-col gap-2 w-full">
                    {order.status === OrderStatus.PENDING && (
                      <button 
                        onClick={() => updateOrderStatus(order.id, OrderStatus.PREPARING)}
                        className="w-full py-2 bg-green-600 text-white text-xs font-bold rounded-lg hover:bg-green-700"
                      >
                        Accept & Prepare
                      </button>
                    )}
                    {order.status === OrderStatus.PREPARING && (
                      <button 
                        onClick={() => updateOrderStatus(order.id, OrderStatus.READY)}
                        className="w-full py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700"
                      >
                        Ready for Pickup
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-bold text-xl mb-4">Your Current Menu</h3>
            {myRes.menu.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4">
                <img src={item.image} className="w-16 h-16 rounded object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold">{item.name}</h4>
                  <p className="text-sm text-gray-500">${item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                   <div className={`w-3 h-3 rounded-full ${item.available ? 'bg-green-500' : 'bg-red-500'}`}></div>
                   <span className="text-xs text-gray-400">{item.available ? 'Available' : 'Out of Stock'}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border h-fit sticky top-24">
            <h3 className="text-lg font-bold mb-4">Add New Item</h3>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Item Name" 
                className="w-full p-2 border rounded"
                value={newItem.name}
                onChange={e => setNewItem({...newItem, name: e.target.value})}
              />
              <input 
                type="number" 
                placeholder="Price" 
                className="w-full p-2 border rounded"
                value={newItem.price}
                onChange={e => setNewItem({...newItem, price: Number(e.target.value)})}
              />
              <textarea 
                placeholder="Description" 
                className="w-full p-2 border rounded h-20"
                value={newItem.description}
                onChange={e => setNewItem({...newItem, description: e.target.value})}
              />
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={newItem.isVeg} onChange={e => setNewItem({...newItem, isVeg: e.target.checked})} />
                  Veg?
                </label>
              </div>
              <button 
                onClick={handleAddItem}
                className="w-full py-3 bg-rose-600 text-white rounded-lg font-bold hover:bg-rose-700 transition"
              >
                Add to Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default RestaurantDashboard;
