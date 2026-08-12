import React, { useContext, useEffect, useState } from 'react';

import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag } from 'lucide-react';
import api from '../utils/api';

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const [address, setAddress] = useState('');

  useEffect(() => {
    const savedAddress = localStorage.getItem('shopee_address');
    if (savedAddress) setAddress(savedAddress);
  }, []);

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!address || !address.trim()) {
      alert('Alamat wajib diisi');
      return;
    }

    // simpan alamat supaya checkout berikutnya otomatis terisi
    localStorage.setItem('shopee_address', address.trim());

    try {
      await api.post('/orders', {
        items: cart.map(item => ({ productId: item.id, quantity: item.quantity, price: item.price })),
        totalAmount: total,
        address: address.trim()
      });
      alert('Pesanan berhasil dibuat!');
      clearCart();
      navigate('/');
    } catch (error) {
      const msg = error?.response?.data?.error || 'Gagal membuat pesanan';
      alert(msg);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-lg shadow-sm">
        <ShoppingBag size={64} className="mx-auto text-gray-200 mb-4" />
        <h2 className="text-xl font-medium text-gray-500">Keranjang Belanja Kosong</h2>
        <button 
          onClick={() => navigate('/')}
          className="mt-6 bg-shopee text-white px-6 py-2 rounded-lg font-bold hover:bg-shopee/90 transition"
        >
          Mulai Belanja
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Keranjang Belanja</h2>
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center border border-gray-100 hover:border-tokopedia/30 transition-colors">
              <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-lg border" />
              <div className="ml-4 flex-1">
                <h3 className="font-medium text-gray-800 text-sm line-clamp-1">{item.name}</h3>
                <p className="text-tokopedia font-bold">Rp {item.price.toLocaleString()}</p>
                <p className="text-xs text-gray-400 mt-1">Kuantitas: {item.quantity}</p>
              </div>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="p-2 text-gray-300 hover:text-red-500 transition"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
          <h2 className="text-lg font-bold mb-6 border-b pb-4 text-gray-800">Ringkasan Belanja</h2>
          <div className="flex justify-between mb-4 text-sm">
            <span className="text-gray-500">Total Harga ({cart.length} barang)</span>
            <span className="font-medium text-gray-800">Rp {total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between mb-8 text-lg font-black border-t pt-4">
            <span className="text-gray-800">Total Bayar</span>
            <span className="text-tokopedia">Rp {total.toLocaleString()}</span>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-800 mb-2">Alamat lengkap</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={4}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-tokopedia/40"
              placeholder="Masukkan alamat lengkap (nama jalan, no rumah, kecamatan, kota, kode pos)"
            />
          </div>

          <button 
            onClick={handleCheckout}
            className="w-full bg-tokopedia text-white py-3.5 rounded-xl font-black hover:opacity-90 shadow-lg shadow-tokopedia/20 transition active:scale-95"
          >
            Beli Sekarang
          </button>
          {!user && (
            <p className="text-center text-[10px] text-gray-400 mt-4 italic">Login dulu yuk untuk selesaikan pesananmu</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
