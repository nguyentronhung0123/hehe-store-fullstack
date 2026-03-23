import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://127.0.0.1:5007/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      alert(data.message);
    } catch (err) {
      alert(err.message || 'Lỗi gửi yêu cầu');
    }
  };

  return (
    <div className="container mx-auto px-4 py-20 flex justify-center items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl border-4 border-apple-blue"
      >
        <h2 className="text-3xl font-black text-center mb-10 tracking-tight italic uppercase">Quên Mật Khẩu</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <input
              type="email"
              placeholder="Email"
              className="w-full h-14 bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 outline-none focus:border-apple-blue transition-colors font-medium"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full h-14 bg-apple-blue text-white font-black rounded-2xl text-lg shadow-lg hover:bg-blue-600 transition-all active:scale-95 uppercase tracking-wide"
          >
            Gửi Yêu Cầu
          </button>
          <div className="text-center">
            <Link to="/dangnhap" className="text-apple-blue font-bold hover:underline">Quay lại đăng nhập</Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;