import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();
const API_BASE = 'http://127.0.0.1:5007/api/auth';

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => JSON.parse(localStorage.getItem('hehe_currentUser')) || null);
  const [carts, setCarts] = useState(() => JSON.parse(localStorage.getItem('hehe_carts')) || {});

  useEffect(() => {
    localStorage.setItem('hehe_currentUser', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('hehe_carts', JSON.stringify(carts));
  }, [carts]);

  const register = async (fullName, email, password) => {
    const response = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Đăng ký thất bại');
    return data;
  };

  const login = async (email, password) => {
    const response = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Đăng nhập thất bại');
    setCurrentUser({ email: data.email, fullName: data.fullName, token: data.token });
    return data;
  };

  const loginWithGoogle = async (code) => {
    const response = await fetch(`${API_BASE}/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    });
    const data = await response.json();
    console.log('Google login response:', response.status, data);
    if (!response.ok) throw new Error(data.message || 'Google login thất bại');
    setCurrentUser({ email: data.email, fullName: data.fullName, token: data.token });
    return data;
  };

  const getGoogleAuthUrl = () => {
    const clientId = '59994646938-0ocq74ftck8in3sofnol81nck419kls8.apps.googleusercontent.com';
    const redirectUri = 'http://localhost:5176/google-callback';
    const scope = 'openid email profile';
    const responseType = 'code';
    return `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=${responseType}&scope=${encodeURIComponent(scope)}`;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const getCart = () => {
    if (!currentUser) return [];
    return carts[currentUser.email] || [];
  };

  const addToCart = (product) => {
    if (!currentUser) {
      throw new Error('Vui lòng đăng nhập để thêm vào giỏ hàng!');
    }
    const userCart = carts[currentUser.email] || [];
    const existingItem = userCart.find(item => item.id === product.id);
    let newCart;
    if (existingItem) {
      newCart = userCart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
    } else {
      newCart = [...userCart, { ...product, quantity: 1 }];
    }
    setCarts({ ...carts, [currentUser.email]: newCart });
  };

  const updateQuantity = (productId, delta) => {
    if (!currentUser) return;
    const userCart = carts[currentUser.email] || [];
    const newCart = userCart.map(item => {
      if (item.id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean);
    setCarts({ ...carts, [currentUser.email]: newCart });
  };

  const removeFromCart = (productId) => {
    if (!currentUser) return;
    const userCart = carts[currentUser.email] || [];
    const newCart = userCart.filter(item => item.id !== productId);
    setCarts({ ...carts, [currentUser.email]: newCart });
  };

  const clearCart = () => {
    if (!currentUser) return;
    setCarts({ ...carts, [currentUser.email]: [] });
  };

  return (
    <AuthContext.Provider value={{ currentUser, register, login, loginWithGoogle, getGoogleAuthUrl, logout, cart: getCart(), addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
