import React, { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { CartContext } from '../context/CartContext';
import { Plus, CheckCircle, Star, Search, Filter } from 'lucide-react';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const { addToCart } = useContext(CartContext);

  const categories = ['Semua', 'Elektronik', 'Fashion', 'Rumah Tangga', 'Gaming'];

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;
    
    if (selectedCategory !== 'Semua') {
      result = result.filter(p => p.category === selectedCategory);
    }
    
    if (searchTerm) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredProducts(result);
  }, [searchTerm, selectedCategory, products]);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
      setFilteredProducts(res.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-10">Memuat produk Tokopedia...</div>;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-tokopedia to-emerald-600 rounded-2xl p-8 text-white flex justify-between items-center shadow-lg relative overflow-hidden">
        <div className="z-10">
          <h2 className="text-4xl font-black mb-2 tracking-tighter">TRAKTIRAN AKHIR BULAN!</h2>
          <p className="text-lg opacity-90 mb-6">Diskon hingga 90% untuk produk pilihan hari ini.</p>
          <button className="bg-white text-tokopedia px-8 py-2.5 rounded-xl font-bold hover:shadow-lg transition">Cek Sekarang</button>
        </div>
        <div className="absolute right-[-30px] top-[-30px] bg-white/10 w-80 h-80 rounded-full blur-3xl"></div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center sticky top-20 z-40">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Cari produk impianmu di sini..." 
            className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none focus:border-tokopedia transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition ${
                selectedCategory === cat 
                ? 'bg-tokopedia text-white shadow-md' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-gray-800 tracking-tight flex items-center">
            <Star className="text-yellow-400 mr-2 fill-yellow-400" size={20} />
            Pilihan Terbaik Untukmu
          </h1>
          <span className="text-sm text-gray-500">{filteredProducts.length} Produk ditemukan</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-500">Wah, produk yang kamu cari belum ada nih.</p>
            <button onClick={() => {setSearchTerm(''); setSelectedCategory('Semua');}} className="mt-4 text-tokopedia font-bold">Tampilkan Semua Produk</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col h-full cursor-pointer">
                <div className="relative h-40 overflow-hidden bg-gray-50">
                  <img 
                    src={product.imageUrl || 'https://via.placeholder.com/200'} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                    Flash Sale
                  </div>
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <span className="text-[10px] text-gray-400 uppercase font-bold mb-1">{product.category}</span>
                  <h3 className="text-sm text-gray-800 mb-1 line-clamp-2 leading-snug h-10 group-hover:text-tokopedia transition-colors">{product.name}</h3>
                  <p className="text-gray-900 font-bold text-base mb-1">Rp {product.price.toLocaleString()}</p>
                  
                  <div className="flex items-center text-[10px] text-tokopedia font-bold mb-2">
                    <CheckCircle size={12} className="mr-1 fill-tokopedia text-white" />
                    Official Store
                  </div>

                  <div className="mt-auto flex justify-between items-center pt-2 border-t border-gray-50">
                    <div className="flex items-center text-[10px] text-gray-400">
                      <Star size={10} className="text-yellow-400 fill-yellow-400 mr-1" />
                      4.9 | Terjual {Math.floor(Math.random() * 500) + 50}
                    </div>
                    <button 
                      onClick={(e) => { e.preventDefault(); addToCart(product); }}
                      className="bg-tokopedia text-white p-1.5 rounded-lg hover:opacity-90 transition active:scale-95 shadow-sm"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
