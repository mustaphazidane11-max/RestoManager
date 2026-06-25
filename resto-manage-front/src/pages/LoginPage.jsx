import React, { useState } from 'react';
import axios from 'axios';
// 🚀 Mbachi m7tajinash useNavigate hadi
// import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  // 🚀 Mbachi m7tajinash navigate hadi
  // const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/api/login', { email, password });
      
      // 🚀 Save token f localStorage
      localStorage.setItem('token', res.data.access_token);
      
      // 🚀 Hard reload b window.location.href bach yforce refresh l'app
      window.location.href = '/';
      
    } catch (err) {
      console.error("Login Error:", err);
      setError('Email aw Password ghlat!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121212] text-white">
      <form onSubmit={handleLogin} className="bg-[#171717] p-8 rounded-2xl border border-neutral-800 w-96">
        <h2 className="text-2xl font-bold text-orange-500 mb-6">RestoManage Login</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        
        <input 
          type="email" 
          placeholder="Email" 
          required
          className="w-full bg-[#262626] border border-neutral-800 rounded-xl p-3 mb-4 text-white focus:outline-none focus:border-orange-500 transition"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Password" 
          required
          className="w-full bg-[#262626] border border-neutral-800 rounded-xl p-3 mb-4 text-white focus:outline-none focus:border-orange-500 transition"
          onChange={(e) => setPassword(e.target.value)}
        />
        
        <button 
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 transition text-white py-3 rounded-xl font-bold"
        >
          Login
        </button>
      </form>
    </div>
  );
}