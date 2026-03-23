import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Category from './pages/Category';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import News from './pages/News';
import GoogleCallback from './pages/GoogleCallback';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import FloatButtons from './components/FloatButtons';

function App() {
  return (
    <AuthProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/danhmuc/:category" element={<Category />} />
            <Route path="/sanpham/:id" element={<ProductDetail />} />
            <Route path="/giohang" element={<Cart />} />
            <Route path="/dangnhap" element={<Login />} />
            <Route path="/dangki" element={<Register />} />
            <Route path="/quenmatkhau" element={<ForgotPassword />} />
            <Route path="/reset-password/:code" element={<ResetPassword />} />
            <Route path="/google-callback" element={<GoogleCallback />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/tintuc" element={<News />} />
          </Routes>
        </main>
        <Footer />
        <FloatButtons />
      </div>
    </AuthProvider>
  );
}

export default App;
