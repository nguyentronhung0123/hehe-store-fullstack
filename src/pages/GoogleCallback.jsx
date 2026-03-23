import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const GoogleCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loginWithGoogle } = useAuth();

  useEffect(() => {
    const code = searchParams.get('code');
    if (!code) {
      alert('Không lấy được code Google.');
      navigate('/dangnhap');
      return;
    }
    (async () => {
      try {
        await loginWithGoogle(code);
        alert('Đăng nhập Google thành công');
        navigate('/');
      } catch (err) {
        console.error('Google login error:', err);
        alert(err.message || 'Google login thất bại');
        navigate('/dangnhap');
      }
    })();
  }, [searchParams, navigate, loginWithGoogle]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-2xl font-bold">Đang xử lý đăng nhập Google...</p>
      </div>
    </div>
  );
};

export default GoogleCallback;
