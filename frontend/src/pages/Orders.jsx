import React, { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { Package, Clock, CheckCircle } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/my-orders');
      // Sort orders by date (newest first)
      const sortedOrders = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setOrders(sortedOrders);
    } catch (err) {
      console.error('Fetch Orders Error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-20">Loading pesanan...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800 tracking-tight">Daftar Transaksi</h1>
      
      <div className="space-y-6">
        {orders.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl shadow-sm text-gray-400 border border-gray-100">
            <Package size={64} className="mx-auto mb-4 opacity-10" />
            <p className="text-lg">Belum ada transaksi nih.</p>
            <button onClick={() => navigate('/')} className="mt-4 text-tokopedia font-bold">Ayo Belanja Sekarang!</button>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className={`bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow`}>
              <div className="px-5 py-3 flex justify-between items-center border-b border-gray-50 bg-gray-50/50">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center text-gray-500 text-xs font-medium">
                    <Clock size={14} className="mr-1.5" />
                    {new Date(order.createdAt).toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'})}
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-black uppercase tracking-widest ${order.status === 'PENDING' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                    {order.status === 'PENDING' ? 'Menunggu Konfirmasi' : 'Selesai'}
                  </span>
                  <span className="text-[10px] text-gray-300 font-mono">INV/{order.id}/TKP/2026</span>
                </div>
              </div>
              
              <div className="p-5">
                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center">
                      <img src={item.product.imageUrl} alt="" className="w-16 h-16 object-cover rounded-xl border border-gray-100" />
                      <div className="ml-4 flex-1">
                        <p className="font-bold text-gray-800 text-sm leading-tight">{item.product.name}</p>
                        <p className="text-xs text-gray-400 mt-1">{item.quantity} barang x Rp {item.price.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Harga Barang</p>
                        <p className="font-bold text-gray-800 text-sm">Rp {(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-end">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Total Belanja</p>
                    <p className="text-tokopedia font-black text-xl">Rp {order.totalAmount.toLocaleString()}</p>
                  </div>
                  <button className="border border-tokopedia text-tokopedia px-6 py-2 rounded-xl text-sm font-bold hover:bg-tokopedia/5 transition">
                    Lihat Detail Transaksi
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;
