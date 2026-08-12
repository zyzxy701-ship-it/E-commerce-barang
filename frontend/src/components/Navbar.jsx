import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, LayoutDashboard } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white text-gray-700 shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tight flex items-center text-tokopedia">
          <span className="bg-tokopedia text-white px-2 py-0.5 rounded mr-1">T</span>
          tokopedia
        </Link>

        <div className="flex-1 max-w-xl mx-10 hidden md:block">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Cari di Tokopedia" 
              className="w-full border rounded-lg px-4 py-1.5 outline-none focus:border-tokopedia transition text-sm"
            />
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <Link to="/cart" className="relative hover:text-tokopedia transition">
            <ShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-tokopedia text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-white">
                {cart.length}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center space-x-4 border-l pl-4">
              {user.role === 'ADMIN' && (
                <Link to="/admin" className="text-sm font-medium hover:text-tokopedia">Admin</Link>
              )}
              <Link to="/orders" className="text-sm font-medium hover:text-tokopedia">Pesanan</Link>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-semibold truncate max-w-[100px]">{user.name}</span>
                <button 
                  onClick={handleLogout}
                  className="text-gray-400 hover:text-red-500 transition"
                >
                  <LogOut size={18} />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link to="/login" className="border border-tokopedia text-tokopedia px-4 py-1.5 rounded-lg font-bold hover:bg-gray-50 transition text-sm">Masuk</Link>
              <Link to="/register" className="bg-tokopedia text-white px-4 py-1.5 rounded-lg font-bold hover:opacity-90 transition text-sm">Daftar</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
