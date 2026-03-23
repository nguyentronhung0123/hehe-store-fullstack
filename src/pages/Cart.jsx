import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, currentUser } = useAuth();
  const navigate = useNavigate();

  const parsePrice = (priceStr) => {
    if (typeof priceStr === 'number') return priceStr;
    return parseInt(priceStr.replace(/[^0-9]/g, ''));
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price).replace('₫', 'đ');
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      const price = typeof item.price === 'string' ? parsePrice(item.price) : item.price;
      return total + price * item.quantity;
    }, 0);
  };

  if (!currentUser) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
          <div className="w-20 h-20 bg-apple-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-apple-blue" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Bạn chưa đăng nhập</h2>
          <p className="text-gray-500 mb-8">Vui lòng đăng nhập để xem giỏ hàng của bạn và tiếp tục mua sắm.</p>
          <button
            onClick={() => navigate('/dangnhap')}
            className="w-full py-4 bg-apple-blue text-white rounded-xl font-bold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
          >
            Đăng nhập ngay
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-black mb-10 italic uppercase border-l-8 border-apple-blue pl-6">Giỏ hàng của bạn</h1>

      {cart.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200"
        >
          <ShoppingBag className="w-20 h-20 text-gray-300 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-500 mb-4">Giỏ hàng trống</h2>
          <p className="text-gray-400 mb-8">Hãy chọn cho mình những siêu phẩm Apple mới nhất nhé!</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-apple-blue text-white rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-apple-blue/20"
          >
            Khám phá sản phẩm
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={`${item.id}-${item.selectedStorage}-${item.selectedColor}`}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6 group hover:shadow-md transition-shadow"
                >
                  <div className="w-32 h-32 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 p-2 group-hover:scale-105 transition-transform">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-3">
                      {item.selectedStorage && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full uppercase">
                          {item.selectedStorage}
                        </span>
                      )}
                      {item.selectedColor && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full">
                          {item.selectedColor}
                        </span>
                      )}
                    </div>
                    <p className="text-apple-blue font-black text-lg">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-2xl">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:bg-gray-100 transition-colors text-gray-600"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="w-8 text-center font-bold text-lg">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:bg-gray-100 transition-colors text-gray-600"
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-4 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all"
                  >
                    <Trash2 size={22} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-24">
              <h2 className="text-2xl font-bold mb-8 border-b border-white/10 pb-4 italic uppercase">Tóm tắt đơn hàng</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-400">
                  <span>Tạm tính</span>
                  <span className="font-bold">{formatPrice(calculateTotal())}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Phí vận chuyển</span>
                  <span className="text-green-400 font-bold italic">Miễn phí</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <span className="text-lg font-bold">Tổng cộng</span>
                  <div className="text-right">
                    <span className="block text-3xl font-black text-apple-gold">
                      {formatPrice(calculateTotal())}
                    </span>
                    <span className="text-xs text-gray-500 uppercase italic">(Đã bao gồm VAT)</span>
                  </div>
                </div>
              </div>

              <button
                className="w-full py-5 bg-red-600 text-white rounded-2xl font-black text-lg uppercase tracking-wider hover:bg-red-700 transition-all shadow-xl shadow-red-600/30 active:scale-[0.98]"
                onClick={() => alert('Cảm ơn bạn đã đặt hàng! Đơn hàng đang được xử lý.')}
              >
                Thanh toán ngay
              </button>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-white/5 rounded-2xl">
                  <p className="text-[10px] text-gray-400 uppercase mb-1">Giao hàng</p>
                  <p className="text-xs font-bold">Siêu tốc 2h</p>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-2xl">
                  <p className="text-[10px] text-gray-400 uppercase mb-1">Bảo mật</p>
                  <p className="text-xs font-bold">SSL 256-bit</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
