
import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { useApp } from '../../store';
import { Restaurant, MenuItem, OrderStatus, Order } from '../../types';

const CustomerHome: React.FC = () => {
  const { restaurants, placeOrder, currentUser, orders, reviews, addReview } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRes, setSelectedRes] = useState<Restaurant | null>(null);
  const [cart, setCart] = useState<{item: MenuItem, qty: number}[]>([]);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'MENU' | 'REVIEWS'>('MENU');

  // Review Modal State
  const [reviewingOrder, setReviewingOrder] = useState<Order | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const filteredRestaurants = restaurants.filter(r => 
    r.status === 'APPROVED' && (r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.cuisine.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(p => p.item.id === item.id);
      if (existing) {
        return prev.map(p => p.item.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.map(p => p.item.id === itemId ? { ...p, qty: p.qty - 1 } : p).filter(p => p.qty > 0));
  };

  const cartCount = cart.reduce((acc, c) => acc + c.qty, 0);
  const cartTotal = cart.reduce((acc, c) => acc + (c.item.price * c.qty), 0);

  const handleCheckout = () => {
    if (!selectedRes || cart.length === 0) return;
    
    const deliveryFee = 2.50;
    const tax = cartTotal * 0.05;

    placeOrder({
      customerId: currentUser?.id || 'unknown',
      customerName: currentUser?.name || 'Customer',
      restaurantId: selectedRes.id,
      restaurantName: selectedRes.name,
      items: cart.map(c => ({
        menuItemId: c.item.id,
        name: c.item.name,
        price: c.item.price,
        quantity: c.qty
      })),
      total: cartTotal + deliveryFee + tax,
      deliveryFee,
      tax,
      address: 'House #42, Sector B, Mardan',
      paymentMethod: 'COD'
    });

    setCart([]);
    setSelectedRes(null);
    setShowOrderSuccess(true);
    setTimeout(() => setShowOrderSuccess(false), 3000);
  };

  const handleSubmitReview = () => {
    if (!reviewingOrder) return;
    addReview({
      orderId: reviewingOrder.id,
      restaurantId: reviewingOrder.restaurantId,
      customerId: currentUser?.id || 'unknown',
      customerName: currentUser?.name || 'Customer',
      rating,
      comment
    });
    setReviewingOrder(null);
    setRating(5);
    setComment('');
  };

  const resReviews = reviews.filter(rev => rev.restaurantId === selectedRes?.id);

  return (
    <Layout>
      {showOrderSuccess && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl z-[60] text-sm font-bold flex items-center gap-2 animate-bounce">
          <span>🎉</span> Order placed successfully!
        </div>
      )}

      {/* Review Modal */}
      {reviewingOrder && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-[70] backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 animate-in zoom-in-95 duration-200">
            <h3 className="text-2xl font-bold mb-2">Rate your order</h3>
            <p className="text-gray-500 text-sm mb-6">How was your experience with {reviewingOrder.restaurantName}?</p>
            
            <div className="flex justify-center gap-2 mb-8">
              {[1, 2, 3, 4, 5].map((s) => (
                <button 
                  key={s} 
                  onClick={() => setRating(s)}
                  className={`text-4xl transition-transform hover:scale-110 ${s <= rating ? 'text-yellow-400' : 'text-gray-200'}`}
                >
                  ★
                </button>
              ))}
            </div>

            <textarea 
              placeholder="Write your review here... (Optional)"
              className="w-full p-4 border rounded-2xl bg-gray-50 text-sm h-32 outline-none focus:ring-2 focus:ring-rose-500 mb-6"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <div className="flex gap-3">
              <button 
                onClick={() => setReviewingOrder(null)}
                className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold text-sm"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmitReview}
                className="flex-1 py-3 bg-rose-600 text-white rounded-xl font-bold text-sm"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedRes ? (
        <div className="animate-in fade-in duration-300">
          <button 
            onClick={() => {setSelectedRes(null); setCart([]); setActiveTab('MENU');}}
            className="mb-4 text-gray-500 hover:text-gray-900 flex items-center gap-1 text-sm font-medium"
          >
            ← Back
          </button>
          
          <div className="relative rounded-2xl overflow-hidden mb-6 h-48 md:h-64 shadow-lg">
            <img src={selectedRes.image} className="w-full h-full object-cover" alt={selectedRes.name} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-3xl font-black tracking-tight">{selectedRes.name}</h3>
              <p className="opacity-90 text-sm font-medium">{selectedRes.cuisine} • {selectedRes.deliveryTime}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-0.5">
                  {selectedRes.rating} ★
                </span>
                <span className="text-xs font-semibold">{resReviews.length} Reviews</span>
              </div>
            </div>
          </div>

          <div className="flex border-b mb-6 overflow-x-auto hide-scrollbar gap-8">
            <button 
              onClick={() => setActiveTab('MENU')}
              className={`pb-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'MENU' ? 'border-rose-600 text-rose-600' : 'border-transparent text-gray-400'}`}
            >
              Order Online
            </button>
            <button 
              onClick={() => setActiveTab('REVIEWS')}
              className={`pb-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'REVIEWS' ? 'border-rose-600 text-rose-600' : 'border-transparent text-gray-400'}`}
            >
              Reviews ({resReviews.length})
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:col-span-2 flex-1">
              {activeTab === 'MENU' ? (
                <>
                  <div className="flex items-center gap-4 mb-6 overflow-x-auto pb-2 hide-scrollbar">
                    <button className="px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-bold whitespace-nowrap">Recommended</button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-bold whitespace-nowrap">Main Course</button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-bold whitespace-nowrap">Combos</button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-bold whitespace-nowrap">Beverages</button>
                  </div>

                  <div className="space-y-6">
                    {selectedRes.menu.map(item => (
                      <div key={item.id} className="flex justify-between gap-4 py-6 border-b last:border-0">
                        <div className="flex-1">
                          <div className={`w-4 h-4 border-2 flex items-center justify-center p-0.5 mb-1 ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
                            <div className={`w-full h-full rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
                          </div>
                          <h4 className="text-lg font-bold text-gray-800">{item.name}</h4>
                          <p className="text-sm font-bold text-gray-700 mt-1">${item.price}</p>
                          <p className="text-sm text-gray-400 mt-2 line-clamp-2 leading-relaxed">{item.description}</p>
                        </div>
                        <div className="relative w-28 h-28 flex-shrink-0">
                          <img src={item.image} className="w-full h-full rounded-xl object-cover shadow-md" alt={item.name} />
                          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20">
                            {cart.find(c => c.item.id === item.id) ? (
                              <div className="flex items-center justify-between bg-white border border-rose-600 text-rose-600 font-bold rounded-lg overflow-hidden shadow-lg h-8">
                                <button onClick={() => removeFromCart(item.id)} className="w-1/3 hover:bg-rose-50">-</button>
                                <span className="text-xs">{cart.find(c => c.item.id === item.id)?.qty}</span>
                                <button onClick={() => addToCart(item)} className="w-1/3 hover:bg-rose-50">+</button>
                              </div>
                            ) : (
                              <button 
                                onClick={() => addToCart(item)}
                                className="w-full h-8 bg-white border border-gray-200 text-rose-600 font-black text-[10px] uppercase rounded-lg shadow-lg hover:bg-rose-50 transition"
                              >
                                ADD
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                  {resReviews.length === 0 ? (
                    <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed">
                      <p className="text-gray-400 italic">No reviews yet. Be the first to rate!</p>
                    </div>
                  ) : (
                    resReviews.map(rev => (
                      <div key={rev.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
                            {rev.customerName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-sm">{rev.customerName}</p>
                            <p className="text-[10px] text-gray-400 uppercase tracking-widest">{new Date(rev.timestamp).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="flex gap-0.5 mb-2">
                          {[1, 2, 3, 4, 5].map(s => (
                            <span key={s} className={`text-xs ${s <= rev.rating ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                          ))}
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Sticky Cart View */}
            {cart.length > 0 && activeTab === 'MENU' && (
              <div className="hidden lg:block w-80 bg-white p-6 rounded-2xl shadow-2xl border h-fit sticky top-8">
                <h3 className="text-xl font-bold mb-4">Cart Summary</h3>
                <div className="space-y-4 mb-6">
                  {cart.map(c => (
                    <div key={c.item.id} className="flex justify-between text-sm">
                      <div className="flex flex-col">
                        <span className="font-bold">{c.item.name}</span>
                        <span className="text-gray-400">Qty: {c.qty}</span>
                      </div>
                      <span className="font-bold text-gray-900">${(c.item.price * c.qty).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t space-y-2 mb-6">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Item Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Delivery Fee</span>
                    <span>$2.50</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold pt-2">
                    <span>Grand Total</span>
                    <span>${(cartTotal + 2.5).toFixed(2)}</span>
                  </div>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full py-4 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition shadow-lg shadow-rose-200"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Floating Cart */}
          {cart.length > 0 && activeTab === 'MENU' && (
            <div className="lg:hidden fixed bottom-20 left-4 right-4 bg-rose-600 text-white p-4 rounded-xl flex justify-between items-center shadow-2xl z-40 animate-in slide-in-from-bottom duration-300">
              <div>
                <p className="text-[10px] font-bold uppercase opacity-80">{cartCount} Items</p>
                <p className="font-bold text-lg">${(cartTotal + 2.5).toFixed(2)} plus taxes</p>
              </div>
              <button onClick={handleCheckout} className="font-black text-sm flex items-center gap-1">
                VIEW CART ➔
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1 relative group">
                <input 
                  type="text"
                  placeholder="Search for restaurant, cuisine or a dish"
                  className="w-full p-4 pl-12 bg-white rounded-xl shadow-sm border border-gray-100 group-focus-within:shadow-md transition-all outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-500 text-xl">🔍</span>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-6">Best Food in Mardan</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRestaurants.map(res => (
                <div 
                  key={res.id} 
                  onClick={() => setSelectedRes(res)}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={res.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={res.name} />
                    <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-tighter shadow-sm">
                      {res.deliveryTime}
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-lg text-gray-800">{res.name}</h3>
                      <div className="bg-green-700 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-0.5 font-bold">
                        {res.rating} ★
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <p className="truncate w-3/4">{res.cuisine}</p>
                      <p className="font-medium">$200 for two</p>
                    </div>
                    <div className="mt-4 pt-3 border-t flex items-center gap-2">
                       <span className="text-xs bg-rose-50 text-rose-600 px-2 py-0.5 rounded font-bold">Max Safety</span>
                       <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-bold">{reviews.filter(rev => rev.restaurantId === res.id).length}+ Reviews</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 bg-gray-50 -mx-4 px-4 py-12 md:-mx-8 md:px-8 border-t">
            <h3 className="text-xl font-bold mb-6">Your Recent Orders</h3>
            <div className="flex flex-col gap-4">
              {orders.filter(o => o.customerId === currentUser?.id).length === 0 ? (
                <p className="text-gray-400 italic">No orders yet. Discover your next meal above!</p>
              ) : (
                orders.filter(o => o.customerId === currentUser?.id).map(o => (
                  <div key={o.id} className="bg-white p-5 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-xl">🍕</div>
                      <div>
                        <p className="font-bold text-gray-900">{o.restaurantName}</p>
                        <p className="text-xs text-gray-400">Order #{o.id.slice(-6)} • {new Date(o.timestamp).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between md:gap-8">
                       <p className="font-bold text-gray-900">${o.total.toFixed(2)}</p>
                       <div className="flex items-center gap-3">
                         <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                          o.status === OrderStatus.DELIVERED ? 'bg-green-100 text-green-700' : 'bg-rose-100 text-rose-700'
                        }`}>
                          {o.status}
                        </span>
                        {o.status === OrderStatus.DELIVERED && !o.hasReview && (
                          <button 
                            onClick={() => setReviewingOrder(o)}
                            className="text-xs font-bold text-rose-600 border border-rose-600 px-3 py-1 rounded-full hover:bg-rose-600 hover:text-white transition"
                          >
                            Rate Order
                          </button>
                        )}
                        {o.hasReview && (
                          <span className="text-[10px] text-gray-400 font-bold italic">Reviewed</span>
                        )}
                       </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default CustomerHome;
