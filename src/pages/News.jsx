import React from 'react';
import { motion } from 'framer-motion';
import { Clock, User, ChevronRight } from 'lucide-react';

const News = () => {
  const articles = [
    {
      id: 1,
      title: "iPhone 17 Pro Max có gì mới? Rò rỉ thông số khủng",
      date: "19/03/2026",
      author: "Admin",
      image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=800",
      excerpt: "Những thông tin mới nhất về chiếc iPhone thế hệ tiếp theo đang làm điên đảo cộng đồng công nghệ..."
    },
    {
      id: 2,
      title: "So sánh MacBook Pro M3 và MacBook Air M4",
      date: "18/03/2026",
      author: "Hẹ Hẹ Review",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800",
      excerpt: "Lựa chọn nào phù hợp cho công việc đồ họa chuyên nghiệp? Cùng Hẹ Hẹ Store phân tích chi tiết..."
    },
    {
      id: 3,
      title: "Top 5 phụ kiện Apple không thể thiếu năm 2026",
      date: "17/03/2026",
      author: "Expert",
      image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba3f9e?auto=format&fit=crop&q=80&w=800",
      excerpt: "Từ AirPods Pro 2 đến Magic Keyboard, đâu là món đồ xứng đáng để bạn xuống tiền ngay lúc này?"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-16 text-center">
        <h1 className="text-5xl font-black italic uppercase tracking-tighter mb-4 border-b-4 border-apple-blue inline-block pb-2">
          Tin tức công nghệ
        </h1>
        <p className="text-gray-500 font-medium text-lg mt-4">Cập nhật những thông tin mới nhất từ thế giới Apple</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {articles.map((article, idx) => (
          <motion.article
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all group"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-6 left-6 px-4 py-2 bg-apple-blue/90 backdrop-blur-md text-white text-xs font-black uppercase rounded-full shadow-lg">
                Tin mới
              </div>
            </div>
            
            <div className="p-8">
              <div className="flex items-center gap-4 text-xs text-gray-400 font-bold uppercase mb-4 tracking-widest">
                <span className="flex items-center gap-1.5"><Clock size={14} /> {article.date}</span>
                <span className="flex items-center gap-1.5"><User size={14} /> {article.author}</span>
              </div>
              
              <h2 className="text-2xl font-black text-gray-900 mb-4 leading-tight group-hover:text-apple-blue transition-colors">
                {article.title}
              </h2>
              
              <p className="text-gray-500 text-sm leading-relaxed mb-8 font-medium">
                {article.excerpt}
              </p>
              
              <button className="flex items-center gap-2 text-apple-blue font-black uppercase text-xs tracking-widest group/btn">
                Đọc thêm 
                <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Newsletter Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-24 bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] text-center text-white relative overflow-hidden shadow-2xl"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-apple-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-apple-gold/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <h3 className="text-3xl font-black italic uppercase mb-4 relative z-10">Đăng ký nhận tin VIP</h3>
        <p className="text-gray-400 mb-8 max-w-lg mx-auto relative z-10">
          Nhận ngay thông báo về các chương trình khuyến mãi và sản phẩm Apple mới nhất.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto relative z-10">
          <input 
            type="email" 
            placeholder="Email của bạn..." 
            className="flex-grow px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-apple-blue transition-all"
          />
          <button className="px-8 py-4 bg-apple-blue hover:bg-blue-600 text-white rounded-2xl font-black uppercase text-sm tracking-widest transition-all shadow-lg shadow-apple-blue/20">
            Đăng ký ngay
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default News;
