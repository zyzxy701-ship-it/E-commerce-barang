import React, { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { Plus, Edit, Trash2, X, Package, CheckCircle, Clock } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    stock: ''
  });
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user && user.role === 'ADMIN') {
      fetchProducts();
      fetchOrders();
    }
  }, [user]);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/admin/all');
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct.id}`, formData);
      } else {
        await api.post('/products', formData);
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      setFormData({ name: '', description: '', price: '', imageUrl: '', stock: '' });
      fetchProducts();
    } catch (error) {
      alert('Gagal menyimpan produk');
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Hapus produk ini?')) {
      await api.delete(`/products/${id}`);
      fetchProducts();
    }
  };

  const confirmOrder = async (orderId) => {
    try {
      await api.put(`/orders/admin/confirm/${orderId}`);
      alert('Pesanan berhasil dikonfirmasi!');
      fetchOrders();
    } catch (err) {
      alert('Gagal konfirmasi pesanan');
    }
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
      stock: product.stock
    });
    setIsModalOpen(true);
  };

  if (!user || user.role !== 'ADMIN') {
    return <div className="text-center mt-10 text-red-600 font-bold">Akses Ditolak! Khusus Admin.</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
      <div className="flex space-x-6 mb-8 border-b">
        <button 
          onClick={() => setActiveTab('products')}
          className={`pb-4 px-2 font-bold transition ${activeTab === 'products' ? 'text-tokopedia border-b-2 border-tokopedia' : 'text-gray-400'}`}
        >
          Produk
        </button>
        <button 
          onClick={() => setActiveTab('orders')}
          className={`pb-4 px-2 font-bold transition ${activeTab === 'orders' ? 'text-tokopedia border-b-2 border-tokopedia' : 'text-gray-400'}`}
        >
          Pesanan Masuk
        </button>
      </div>

      {activeTab === 'products' ? (
        <>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-bold text-gray-800">Manajemen Produk</h1>
            <button 
              onClick={() => { setEditingProduct(null); setFormData({name:'',description:'',price:'',imageUrl:'',stock:''}); setIsModalOpen(true); }}
              className="bg-tokopedia text-white px-4 py-2 rounded-lg flex items-center hover:opacity-90 transition shadow-sm"
            >
              <Plus size={20} className="mr-2" /> Tambah Produk
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm uppercase">
                  <th className="px-4 py-3">Produk</th>
                  <th className="px-4 py-3">Harga</th>
                  <th className="px-4 py-3">Stok</th>
                  <th className="px-4 py-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-4 flex items-center">
                      <img src={product.imageUrl} alt="" className="w-12 h-12 object-cover rounded mr-3 border" />
                      <div>
                        <div className="font-medium text-gray-800">{product.name}</div>
                        <div className="text-xs text-gray-400 truncate w-40">{product.description}</div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-tokopedia font-semibold">Rp {product.price.toLocaleString()}</td>
                    <td className="px-4 py-4 text-gray-600">{product.stock}</td>
                    <td className="px-4 py-4 text-center">
                      <div className="flex justify-center space-x-2">
                        <button onClick={() => openEditModal(product)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition">
                          <Edit size={18} />
                        </button>
                        <button onClick={() => deleteProduct(product.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-full transition">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <h1 className="text-xl font-bold text-gray-800 mb-6">Daftar Pesanan</h1>
          <div className="space-y-6">
            {orders.length === 0 ? (
              <p className="text-center py-10 text-gray-400">Belum ada pesanan masuk.</p>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="border rounded-lg overflow-hidden border-gray-100 shadow-sm">
                  <div className="bg-gray-50 px-4 py-3 flex justify-between items-center border-b">
                    <div>
                      <span className="text-sm font-bold text-gray-700">Order ID: #{order.id}</span>
                      <span className="mx-2 text-gray-300">|</span>
                      <span className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleString()}</span>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${order.status === 'PENDING' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                      {order.status === 'PENDING' ? 'Perlu Dikonfirmasi' : 'Selesai'}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="text-sm mb-4">
                      <p className="font-bold text-gray-800">{order.user.name}</p>
                      <p className="text-gray-500">{order.user.email}</p>
                    </div>
                    <div className="space-y-2 mb-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-gray-600">{item.product.name} x{item.quantity}</span>
                          <span className="font-medium">Rp {(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t pt-3 flex justify-between items-center">
                      <div>
                        <span className="text-gray-500 text-sm">Total Bayar:</span>
                        <span className="ml-2 text-tokopedia font-bold text-lg">Rp {order.totalAmount.toLocaleString()}</span>
                      </div>
                      {order.status === 'PENDING' && (
                        <button 
                          onClick={() => confirmOrder(order.id)}
                          className="bg-tokopedia text-white px-4 py-2 rounded-lg text-sm font-bold hover:opacity-90 transition flex items-center shadow-lg shadow-tokopedia/20"
                        >
                          <CheckCircle size={18} className="mr-1" /> Konfirmasi Pesanan
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-bold text-gray-800">{editingProduct ? 'Edit Produk' : 'Tambah Produk Baru'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Nama Produk</label>
                  <input className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-tokopedia" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Deskripsi</label>
                  <textarea className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-tokopedia h-20" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Harga (Rp)</label>
                  <input type="number" className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-tokopedia" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Stok</label>
                  <input type="number" className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-tokopedia" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} required />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">URL Gambar</label>
                  <input className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-tokopedia" value={formData.imageUrl} onChange={(e) => setFormData({...formData, imageUrl: e.target.value})} placeholder="https://..." required />
                </div>
              </div>
              <div className="pt-4 flex space-x-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2.5 border rounded-lg font-medium hover:bg-gray-50">Batal</button>
                <button type="submit" className="flex-1 px-4 py-2.5 bg-tokopedia text-white rounded-lg font-bold hover:opacity-90 shadow-sm transition">Simpan Produk</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
