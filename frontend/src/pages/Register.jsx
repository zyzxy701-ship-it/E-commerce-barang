import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('USER');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', { name, email, password, role });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-black text-tokopedia">tokopedia</h2>
        <p className="text-gray-500 text-sm mt-1">Daftar akun Tokopedia baru</p>
      </div>
      {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-6 text-xs border border-red-100 font-medium">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Nama Lengkap</label>
          <input 
            type="text" 
            className="w-full border rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-tokopedia/20 focus:border-tokopedia outline-none transition-all"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Contoh: Budi Santoso"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Email</label>
          <input 
            type="email" 
            className="w-full border rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-tokopedia/20 focus:border-tokopedia outline-none transition-all"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="nama@email.com"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Password</label>
          <input 
            type="password" 
            className="w-full border rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-tokopedia/20 focus:border-tokopedia outline-none transition-all"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Min. 6 karakter"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Daftar Sebagai</label>
          <select 
            className="w-full border rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-tokopedia/20 focus:border-tokopedia outline-none transition-all"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="USER">Pembeli</option>
            <option value="ADMIN">Penjual (Admin)</option>
          </select>
        </div>
        <button 
          type="submit" 
          className="w-full bg-tokopedia text-white py-3 rounded-xl font-black hover:opacity-90 transition shadow-lg shadow-tokopedia/20 active:scale-[0.98] mt-4"
        >
          Daftar Sekarang
        </button>
      </form>
      <div className="mt-8 text-center text-sm text-gray-500">
        Sudah punya akun? <Link to="/login" className="text-tokopedia hover:underline font-bold">Masuk di sini</Link>
      </div>
    </div>
  );
};

export default Register;
