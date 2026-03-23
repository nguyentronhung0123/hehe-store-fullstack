import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, getGoogleAuthUrl } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      alert('Đăng nhập thành công!');
      navigate('/');
    } catch (err) {
      alert(err.message || 'Đăng nhập thất bại');
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = getGoogleAuthUrl();
  };

  return (
    <div className="container mx-auto px-4 py-20 flex justify-center items-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl border-4 border-apple-blue"
      >
        <h2 className="text-3xl font-black text-center mb-10 tracking-tight italic uppercase">Đăng Nhập</h2>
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
          <div className="space-y-2">
            <input
              type="password"
              placeholder="Mật khẩu"
              className="w-full h-14 bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 outline-none focus:border-apple-blue transition-colors font-medium"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="text-right">
            <Link to="/quenmatkhau" className="text-apple-blue text-sm font-bold hover:underline">Quên mật khẩu?</Link>
          </div>
          <button 
            type="submit"
            className="w-full h-14 bg-apple-blue text-white font-black rounded-2xl text-lg shadow-lg hover:bg-blue-600 transition-all active:scale-95 uppercase tracking-wide"
          >
            Đăng Nhập
          </button>
          <div className="text-center py-4">
            <span className="text-gray-500 font-medium">hoặc</span>
          </div>
          <button 
            type="button"
            onClick={handleGoogleLogin}
            className="w-full h-14 bg-red-500 text-white font-black rounded-2xl text-lg shadow-lg hover:bg-red-600 transition-all active:scale-95 uppercase tracking-wide flex items-center justify-center"
          >
            <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Đăng Nhập Với Google
          </button>
          <div className="pt-4 text-center">
            <p className="text-gray-500 font-medium mb-4">Chưa có tài khoản?</p>
            <Link 
              to="/dangki" 
              className="inline-block w-full h-14 border-2 border-apple-blue text-apple-blue font-bold rounded-2xl leading-[3.25rem] hover:bg-blue-50 transition-colors uppercase"
            >
              Tạo tài khoản mới
            </Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
