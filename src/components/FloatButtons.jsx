import React, { useState, useEffect } from 'react';
import { Phone, Facebook, MapPin, ShoppingCart, ChevronUp, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const FloatButtons = () => {
  const { cart } = useAuth();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buttons = [
    { 
      icon: <Phone size={20} />, 
      href: "tel:0327157039", 
      color: "bg-apple-blue", 
      label: "Gọi ngay",
      shadow: "shadow-blue-500/40"
    },
    { 
      icon: <Facebook size={20} />, 
      href: "https://www.facebook.com/hung.ngue.79", 
      color: "bg-[#1877F2]", 
      label: "Facebook",
      shadow: "shadow-blue-600/40"
    },
    { 
      icon: <MapPin size={20} />, 
      href: "https://maps.app.goo.gl/qzLiymFsyTjQMHur7", 
      color: "bg-[#34A853]", 
      label: "Địa chỉ",
      shadow: "shadow-green-600/40"
    },
  ];

  return (
    <div className="fixed right-4 bottom-6 md:right-8 md:bottom-8 flex flex-col gap-3 md:gap-4 z-[90]">
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="w-10 h-10 md:w-14 md:h-14 bg-gray-900 text-white rounded-2xl flex items-center justify-center shadow-2xl hover:bg-black transition-all group"
          >
            <ChevronUp size={24} className="group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {buttons.map((btn, idx) => (
        <motion.a
          key={idx}
          href={btn.href}
          target={btn.href.startsWith('http') ? "_blank" : undefined}
          rel={btn.href.startsWith('http') ? "noopener noreferrer" : undefined}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
          className={`w-10 h-10 md:w-14 md:h-14 ${btn.color} text-white rounded-2xl flex items-center justify-center shadow-xl ${btn.shadow} hover:scale-110 active:scale-95 transition-all group relative`}
        >
          {btn.icon}
          <span className="absolute right-full mr-4 px-3 py-1.5 bg-gray-900 text-white text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none hidden md:block">
            {btn.label}
          </span>
        </motion.a>
      ))}

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Link 
          to="/giohang" 
          className="w-12 h-12 md:w-16 md:h-16 bg-apple-gold text-white rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center shadow-2xl shadow-yellow-600/40 hover:scale-110 active:scale-95 transition-all group relative border-4 border-white"
        >
          <ShoppingCart size={24} className="group-hover:rotate-12 transition-transform" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-apple-red text-white text-[10px] md:text-xs font-black w-6 h-6 md:w-7 md:h-7 flex items-center justify-center rounded-full border-2 border-white shadow-lg animate-bounce">
              {cartCount}
            </span>
          )}
          <span className="absolute right-full mr-4 px-3 py-1.5 bg-gray-900 text-white text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none hidden md:block">
            Giỏ hàng ({cartCount})
          </span>
        </Link>
      </motion.div>
    </div>
  );
};

export default FloatButtons;
