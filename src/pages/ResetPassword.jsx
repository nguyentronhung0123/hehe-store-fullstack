import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const ResetPassword = () => {
  const { code } = useParams();
  const [newPassword, setNewPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://127.0.0.1:5007/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, newPassword })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      alert(data.message);
      navigate('/dangnhap');
    } catch (err) {
      alert(err.message || 'Lỗi reset mật khẩu');
    }
  };

  return (
    <div className="container mx-auto px-4 py-20 flex justify-center items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl border-4 border-apple-blue"
      >
        <h2 className="text-3xl font-black text-center mb-10 tracking-tight italic uppercase">Reset Mật Khẩu</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <input
              type="password"
              placeholder="Mật khẩu mới"
              className="w-full h-14 bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 outline-none focus:border-apple-blue transition-colors font-medium"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full h-14 bg-apple-blue text-white font-black rounded-2xl text-lg shadow-lg hover:bg-blue-600 transition-all active:scale-95 uppercase tracking-wide"
          >
            Reset Mật Khẩu
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ResetPassword;