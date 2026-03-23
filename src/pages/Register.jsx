import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return alert('Mật khẩu xác nhận không khớp!');
    }
    try {
      await register(formData.fullName, formData.email, formData.password);
      alert('Đăng ký thành công! Hãy đăng nhập.');
      navigate('/dangnhap');
    } catch (err) {
      alert(err.message || 'Đăng ký thất bại');
    }
  };

  return (
    <div className="container mx-auto px-4 py-20 flex justify-center items-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl border-4 border-apple-blue"
      >
        <h2 className="text-3xl font-black text-center mb-10 tracking-tight italic uppercase">Tạo Tài Khoản</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="fullName"
            placeholder="Họ và tên"
            className="w-full h-14 bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 outline-none focus:border-apple-blue transition-colors font-medium"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Mật khẩu"
            className="w-full h-14 bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 outline-none focus:border-apple-blue transition-colors font-medium"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Xác nhận mật khẩu"
            className="w-full h-14 bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 outline-none focus:border-apple-blue transition-colors font-medium"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full h-14 bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 outline-none focus:border-apple-blue transition-colors font-medium"
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          <button 
            type="submit"
            className="w-full h-14 bg-apple-blue text-white font-black rounded-2xl text-lg shadow-lg hover:bg-blue-600 transition-all active:scale-95 uppercase tracking-wide mt-4"
          >
            Đăng Ký Ngay
          </button>
          
          <div className="pt-4 text-center">
            <p className="text-gray-500 font-medium mb-4">Đã có tài khoản?</p>
            <Link 
              to="/dangnhap" 
              className="text-apple-blue font-black hover:underline"
            >
              Đăng nhập tại đây
            </Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Register;
