import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-black text-tokopedia">tokopedia</h2>
        <p className="text-gray-500 text-sm mt-1">Masuk ke akun Tokopedia kamu</p>
      </div>
      {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-6 text-xs border border-red-100 font-medium">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-5">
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
            placeholder="********"
          />
        </div>
        <button 
          type="submit" 
          className="w-full bg-tokopedia text-white py-3 rounded-xl font-black hover:opacity-90 transition shadow-lg shadow-tokopedia/20 active:scale-[0.98]"
        >
          Masuk
        </button>
      </form>
      <div className="mt-8 text-center text-sm text-gray-500">
        Belum punya akun? <Link to="/register" className="text-tokopedia hover:underline font-bold">Daftar di sini</Link>
      </div>
    </div>
  );
};

export default Login;
