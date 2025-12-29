
import React from 'react';
import Layout from '../../components/Layout';
import { useApp } from '../../store';
import { OrderStatus } from '../../types';

const RiderDashboard: React.FC = () => {
  const { riders, orders, updateOrderStatus, currentUser } = useApp();
  const myRider = riders[0]; // Simulation
  const availableOrders = orders.filter(o => o.status === OrderStatus.READY);
  const myCurrentOrders = orders.filter(o => o.riderId === myRider.id && o.status !== OrderStatus.DELIVERED);

  return (
    <Layout title={`Safe Riding, ${currentUser?.name}!`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <p className="text-gray-500 text-sm font-medium">Daily Earnings</p>
          <p className="text-4xl font-bold text-green-600 mt-1">${myRider.earnings.toFixed(2)}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">Duty Status</p>
            <p className="text-xl font-bold text-gray-800 mt-1">{myRider.isAvailable ? 'Online & Available' : 'Offline'}</p>
          </div>
          <div className={`w-12 h-6 rounded-full relative transition ${myRider.isAvailable ? 'bg-green-500' : 'bg-gray-300'}`}>
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${myRider.isAvailable ? 'right-1' : 'left-1'}`}></div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse"></span>
            Assigned Deliveries
          </h3>
          {myCurrentOrders.length === 0 ? (
            <p className="text-gray-400 italic">No active deliveries at the moment.</p>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {myCurrentOrders.map(order => (
                <div key={order.id} className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-rose-600">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold">Collect from {order.restaurantName}</h4>
                      <p className="text-sm text-gray-500">{order.address}</p>
                    </div>
                    <span className="text-xs bg-rose-50 text-rose-600 px-2 py-1 rounded font-bold uppercase">{order.status}</span>
                  </div>
                  <div className="flex gap-2">
                    {order.status === OrderStatus.READY && (
                      <button 
                        onClick={() => updateOrderStatus(order.id, OrderStatus.OUT_FOR_DELIVERY)}
                        className="flex-1 py-3 bg-rose-600 text-white rounded-xl font-bold text-sm"
                      >
                        Start Delivery
                      </button>
                    )}
                    {order.status === OrderStatus.OUT_FOR_DELIVERY && (
                      <button 
                        onClick={() => updateOrderStatus(order.id, OrderStatus.DELIVERED)}
                        className="flex-1 py-3 bg-green-600 text-white rounded-xl font-bold text-sm"
                      >
                        Mark as Delivered
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Available for Pickup</h3>
          <div className="grid grid-cols-1 gap-4">
            {availableOrders.filter(o => !o.riderId).map(order => (
              <div key={order.id} className="bg-white p-4 rounded-xl border flex justify-between items-center">
                <div>
                  <p className="font-bold">{order.restaurantName}</p>
                  <p className="text-xs text-gray-500">Pick up: {order.items.length} items • ${order.deliveryFee} tip</p>
                </div>
                <button 
                  onClick={() => updateOrderStatus(order.id, order.status, myRider.id)}
                  className="px-6 py-2 bg-gray-900 text-white rounded-lg text-sm font-bold"
                >
                  Accept Task
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RiderDashboard;
