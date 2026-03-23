import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import BannerSlider from '../components/BannerSlider';

const Home = () => {
  const categories = [
    { id: 'iphone', name: 'iPhone', title: 'IPHONE' },
    { id: 'macbook', name: 'MacBook', title: 'MACBOOK' },
    { id: 'ipad', name: 'iPad', title: 'IPAD' },
    { id: 'phukien', name: 'Phụ kiện', title: 'PHỤ KIỆN' },
  ];

  return (
    <div className="pb-20">
      {/* Banner Slider */}
      <section className="container mx-auto px-4 mt-6">
        <BannerSlider />
      </section>

      {/* Policies */}
      <section className="container mx-auto px-4 mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { title: 'Giao hàng nhanh', desc: 'Miễn phí toàn quốc', icon: '🚀' },
          { title: 'Bảo hành chính hãng', desc: 'Cam kết 12 tháng', icon: '🛡️' },
          { title: 'Đổi trả 7 ngày', desc: 'Hoàn tiền nếu lỗi', icon: '🔄' },
          { title: 'Hỗ trợ 24/7', desc: 'Tư vấn mọi lúc', icon: '💬' },
        ].map((policy, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white p-4 md:p-6 rounded-3xl text-center shadow-sm hover:shadow-xl border border-gray-100 transition-all group"
          >
            <div className="text-3xl mb-3 group-hover:scale-125 transition-transform duration-300">{policy.icon}</div>
            <h3 className="font-bold text-gray-800 mb-1 uppercase tracking-tight text-xs md:text-sm">{policy.title}</h3>
            <p className="text-gray-400 text-[10px] md:text-xs font-medium">{policy.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Flash Sale Section */}
      <section className="container mx-auto px-4 mt-20">
        <div className="bg-gradient-to-br from-red-600 to-orange-500 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-12 relative overflow-hidden shadow-2xl shadow-red-500/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-white text-[10px] md:text-xs font-black uppercase tracking-widest mb-4">Ưu đãi có hạn</span>
              <h2 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter mb-4">FLASH SALE</h2>
              <p className="text-white/80 font-bold text-lg md:text-xl max-w-md">Giảm ngay đến 5.000.000đ cho iPhone 17 Series!</p>
            </div>
            <div className="flex gap-3 md:gap-4">
              <div className="bg-white/10 backdrop-blur-xl p-3 md:p-4 rounded-2xl border border-white/20 text-center min-w-[70px] md:min-w-[80px]">
                <span className="block text-xl md:text-2xl font-black text-white">02</span>
                <span className="text-[8px] md:text-[10px] text-white/60 uppercase font-bold">Ngày</span>
              </div>
              <div className="bg-white/10 backdrop-blur-xl p-3 md:p-4 rounded-2xl border border-white/20 text-center min-w-[70px] md:min-w-[80px]">
                <span className="block text-xl md:text-2xl font-black text-white">15</span>
                <span className="text-[8px] md:text-[10px] text-white/60 uppercase font-bold">Giờ</span>
              </div>
              <div className="bg-white/10 backdrop-blur-xl p-3 md:p-4 rounded-2xl border border-white/20 text-center min-w-[70px] md:min-w-[80px]">
                <span className="block text-xl md:text-2xl font-black text-white">45</span>
                <span className="text-[8px] md:text-[10px] text-white/60 uppercase font-bold">Phút</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="bg-gray-100/50 py-16 mt-20 overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-8 italic">Đối tác tin cậy</h2>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
             <span className="text-2xl md:text-4xl font-black">APPLE</span>
             <span className="text-2xl md:text-4xl font-black italic">HẸ HẸ</span>
             <span className="text-2xl md:text-4xl font-black">PREMIUM</span>
             <span className="text-2xl md:text-4xl font-black italic tracking-tighter">STORE</span>
          </div>
        </div>
      </section>

      {/* Product Sections */}
      {categories.map((cat) => (
        <section key={cat.id} id={cat.id} className="container mx-auto px-4 mt-20">
          <div className="flex justify-between items-end mb-8 border-l-8 border-apple-blue pl-6">
            <h2 className="text-3xl font-black tracking-tight text-gray-900 uppercase italic">{cat.title}</h2>
            <Link 
              to={`/danhmuc/${cat.id}`} 
              className="text-apple-blue font-bold hover:underline underline-offset-4 flex items-center group"
            >
              Xem tất cả 
              <span className="ml-1 group-hover:translate-x-1 transition-transform">›</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products
              .filter(p => p.category === cat.id)
              .slice(0, 4) // Show only first 4 on home
              .map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Home;
