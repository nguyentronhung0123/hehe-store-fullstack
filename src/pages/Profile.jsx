import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Phone, 
  MapPin, 
  CreditCard, 
  Package, 
  Heart, 
  LogOut, 
  ChevronRight,
  ShieldCheck,
  Settings,
  Bell
} from 'lucide-react';

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  if (!currentUser) {
    navigate('/dangnhap');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { icon: <Package size={22} />, title: 'Đơn hàng của tôi', desc: 'Theo dõi tình trạng đơn hàng', color: 'bg-blue-500' },
    { icon: <Heart size={22} />, title: 'Danh sách yêu thích', desc: 'Các sản phẩm bạn đã lưu', color: 'bg-pink-500' },
    { icon: <MapPin size={22} />, title: 'Địa chỉ nhận hàng', desc: 'Quản lý địa chỉ của bạn', color: 'bg-green-500' },
    { icon: <CreditCard size={22} />, title: 'Phương thức thanh toán', desc: 'Quản lý thẻ và tài khoản', color: 'bg-purple-500' },
  ];

  const secondaryItems = [
    { icon: <Bell size={20} />, title: 'Thông báo' },
    { icon: <ShieldCheck size={20} />, title: 'Bảo mật tài khoản' },
    { icon: <Settings size={20} />, title: 'Cài đặt' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header Profile Section */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white pt-16 pb-32">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-center gap-8"
          >
            <div className="relative group">
              <div className="w-32 h-32 rounded-[2.5rem] bg-apple-gold p-1 shadow-2xl shadow-apple-gold/30">
                <div className="w-full h-full rounded-[2.2rem] bg-white flex items-center justify-center overflow-hidden">
                  <User size={60} className="text-gray-300" />
                </div>
              </div>
              <button className="absolute bottom-0 right-0 p-3 bg-apple-blue rounded-2xl shadow-xl border-4 border-gray-900 group-hover:scale-110 transition-transform">
                <Settings size={18} className="text-white" />
              </button>
            </div>

            <div className="text-center md:text-left space-y-2">
              <h1 className="text-4xl font-black italic tracking-tight">
                XIN CHÀO, <span className="text-apple-gold uppercase">{currentUser.username}</span>
              </h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <span className="flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full text-sm font-bold backdrop-blur-md">
                  <Phone size={16} className="text-apple-gold" />
                  {currentUser.phone || 'Chưa cập nhật'}
                </span>
                <span className="flex items-center gap-2 px-4 py-1.5 bg-apple-blue/20 rounded-full text-sm font-bold text-apple-blue backdrop-blur-md border border-apple-blue/30">
                  <ShieldCheck size={16} />
                  Hội viên VIP
                </span>
              </div>
            </div>

            <div className="md:ml-auto">
              <button 
                onClick={handleLogout}
                className="px-8 py-4 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white rounded-2xl font-black text-sm uppercase transition-all border border-red-600/20 flex items-center gap-3 shadow-lg shadow-red-600/5 group"
              >
                <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                Đăng xuất
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="container mx-auto px-4 -mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Menu Grid */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {menuItems.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-6 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all group"
                >
                  <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                  <ChevronRight size={20} className="text-gray-300 group-hover:translate-x-1 transition-transform" />
                </motion.div>
              ))}
            </div>

            {/* Order Status Visualization (Vip Feature) */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h3 className="text-xl font-black mb-8 italic uppercase border-l-4 border-apple-blue pl-4">Tiến độ đơn hàng gần nhất</h3>
              <div className="flex justify-between relative">
                <div className="absolute top-5 left-10 right-10 h-0.5 bg-gray-100 z-0"></div>
                {[
                  { label: 'Chờ xử lý', done: true },
                  { label: 'Đang chuẩn bị', done: true },
                  { label: 'Đang giao', done: false },
                  { label: 'Hoàn thành', done: false },
                ].map((step, idx) => (
                  <div key={idx} className="relative z-10 flex flex-col items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-lg ${step.done ? 'bg-apple-blue text-white' : 'bg-gray-200 text-gray-400'}`}>
                      {idx + 1}
                    </div>
                    <span className={`text-[10px] uppercase font-black italic tracking-tighter ${step.done ? 'text-apple-blue' : 'text-gray-400'}`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Secondary Menu (Sidebar style) */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
              <h3 className="text-xl font-black mb-6 italic uppercase border-l-4 border-apple-blue pl-4">Hệ thống</h3>
              <div className="space-y-2">
                {secondaryItems.map((item, idx) => (
                  <button key={idx} className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-all group">
                    <span className="flex items-center gap-4 text-gray-700 font-bold group-hover:text-apple-blue transition-colors">
                      <span className="text-gray-400 group-hover:text-apple-blue">{item.icon}</span>
                      {item.title}
                    </span>
                    <ChevronRight size={18} className="text-gray-200 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
              <div className="pt-6 border-t border-gray-100">
                <div className="bg-apple-gold/5 p-6 rounded-3xl border border-apple-gold/10 text-center">
                  <p className="text-xs text-apple-gold uppercase font-black mb-2 tracking-widest italic">Hỗ trợ đặc quyền VIP</p>
                  <p className="text-lg font-bold text-gray-900 mb-4">Bạn cần giúp đỡ?</p>
                  <button className="w-full py-3 bg-gray-900 text-white rounded-2xl font-black text-sm uppercase hover:bg-black transition-all">
                    Liên hệ ngay
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
