import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, User, ShoppingCart, ChevronDown, LogOut, Menu, X, Smartphone, Laptop, Tablet, Headphones } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const { currentUser, logout, cart } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/danhmuc/all?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const productCategories = [
    { id: 'iphone', name: 'iPhone', icon: <Smartphone size={18} />, desc: 'Thế hệ mới nhất' },
    { id: 'macbook', name: 'MacBook', icon: <Laptop size={18} />, desc: 'Sức mạnh vượt trội' },
    { id: 'ipad', name: 'iPad', icon: <Tablet size={18} />, desc: 'Sáng tạo không giới hạn' },
    { id: 'phukien', name: 'Phụ kiện', icon: <Headphones size={18} />, desc: 'Trọn bộ trải nghiệm' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled 
        ? 'bg-white/80 backdrop-blur-xl shadow-lg py-2' 
        : 'bg-apple-blue py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link 
          to="/" 
          className={`font-jaro text-3xl md:text-4xl tracking-tighter transition-colors duration-300 ${
            isScrolled ? 'text-apple-blue' : 'text-white'
          }`}
        >
          Hẹ Hẹ Store
        </Link>

        {/* Desktop Navigation */}
        <nav className={`hidden lg:flex items-center space-x-8 font-bold transition-colors duration-300 ${
          isScrolled ? 'text-gray-700' : 'text-white/90'
        }`}>
          <Link to="/" className="hover:text-apple-gold transition-colors">Trang chủ</Link>
          
          {/* Products Dropdown */}
          <div 
            className="relative group py-2"
            onMouseEnter={() => setIsMenuOpen(true)}
            onMouseLeave={() => setIsMenuOpen(false)}
          >
            <button className="flex items-center space-x-1 hover:text-apple-gold transition-colors">
              <span>Sản phẩm</span>
              <ChevronDown size={16} className={`transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 w-[500px] bg-white rounded-[2rem] shadow-2xl p-6 grid grid-cols-2 gap-4 border border-gray-100"
                >
                  {productCategories.map((cat) => (
                    <Link 
                      key={cat.id} 
                      to={`/danhmuc/${cat.id}`}
                      className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-all group"
                    >
                      <div className="w-12 h-12 bg-apple-blue/10 text-apple-blue rounded-xl flex items-center justify-center group-hover:bg-apple-blue group-hover:text-white transition-all">
                        {cat.icon}
                      </div>
                      <div>
                        <h4 className="text-gray-900 font-black italic uppercase text-sm">{cat.name}</h4>
                        <p className="text-gray-400 text-[10px] font-medium">{cat.desc}</p>
                      </div>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/tintuc" className="hover:text-apple-gold transition-colors">Tin tức</Link>
        </nav>

        {/* Right Group: Search, Auth, Cart */}
        <div className="flex items-center space-x-3 md:space-x-6">
          {/* Search Bar - Desktop */}
          <form 
            onSubmit={handleSearch}
            className={`hidden md:flex items-center rounded-full overflow-hidden px-4 py-2 w-48 lg:w-64 transition-all duration-500 border ${
              isScrolled 
              ? 'bg-gray-100 border-gray-200 focus-within:bg-white focus-within:ring-2 focus-within:ring-apple-blue/20' 
              : 'bg-white/10 border-white/20 focus-within:bg-white/20'
            }`}
          >
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm..." 
              className={`bg-transparent outline-none w-full text-sm placeholder:text-gray-400 transition-colors ${
                isScrolled ? 'text-gray-800' : 'text-white'
              }`}
            />
            <button type="submit" className={isScrolled ? 'text-apple-blue' : 'text-white'}>
              <Search size={18} />
            </button>
          </form>

          {/* Icons Group */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Search Icon - Mobile only */}
            <button className={`md:hidden p-2 transition-colors ${isScrolled ? 'text-apple-blue' : 'text-white'}`}>
              <Search size={22} />
            </button>

            <Link 
              to={currentUser ? "/profile" : "/dangnhap"} 
              className={`p-2 rounded-xl transition-all hover:scale-110 relative group ${
                isScrolled ? 'text-apple-blue bg-apple-blue/5' : 'text-white bg-white/10'
              }`}
            >
              <User size={22} />
              {currentUser && (
                <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-[110]">
                  Hi, {currentUser.username}
                </span>
              )}
            </Link>
            
            <Link 
              to="/giohang" 
              className={`p-2 rounded-xl transition-all hover:scale-110 relative ${
                isScrolled ? 'text-apple-blue bg-apple-blue/5' : 'text-white bg-white/10'
              }`}
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-apple-red text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-lg animate-bounce">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-xl transition-all ${
                isScrolled ? 'text-apple-blue bg-apple-blue/5' : 'text-white bg-white/10'
              }`}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] lg:hidden"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white z-[120] lg:hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 flex items-center justify-between border-b">
                <span className="font-jaro text-2xl text-apple-blue">Hẹ Hẹ Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-gray-100 rounded-xl text-gray-500">
                  <X size={22} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-8">
                {/* Search in Mobile Menu */}
                <form onSubmit={handleSearch} className="relative">
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm sản phẩm..." 
                    className="w-full bg-gray-100 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-apple-blue/20 transition-all font-medium"
                  />
                  <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-apple-blue">
                    <Search size={20} />
                  </button>
                </form>

                <nav className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2 mb-4 italic">Điều hướng</p>
                  <Link to="/" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 text-gray-700 font-bold transition-all">
                    Trang chủ
                  </Link>
                  <Link to="/tintuc" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 text-gray-700 font-bold transition-all">
                    Tin tức
                  </Link>
                  <Link to="/giohang" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 text-gray-700 font-bold transition-all">
                    Giỏ hàng ({cartCount})
                  </Link>
                </nav>

                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2 mb-4 italic">Sản phẩm</p>
                  <div className="grid grid-cols-2 gap-3">
                    {productCategories.map((cat) => (
                      <Link 
                        key={cat.id} 
                        to={`/danhmuc/${cat.id}`}
                        className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-2xl hover:bg-apple-blue/5 hover:text-apple-blue transition-all group"
                      >
                        <span className="mb-2 p-2 bg-white rounded-xl shadow-sm group-hover:bg-apple-blue group-hover:text-white transition-all">{cat.icon}</span>
                        <span className="text-xs font-black uppercase italic">{cat.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t bg-gray-50">
                {currentUser ? (
                  <div className="space-y-3">
                    <Link to="/profile" className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm font-bold text-gray-700">
                      <div className="w-10 h-10 bg-apple-blue/10 text-apple-blue rounded-full flex items-center justify-center">
                        <User size={20} />
                      </div>
                      <span>{currentUser.username}</span>
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="w-full py-4 bg-red-50 text-red-500 rounded-2xl font-black uppercase text-sm flex items-center justify-center gap-2"
                    >
                      <LogOut size={18} />
                      Đăng xuất
                    </button>
                  </div>
                ) : (
                  <Link 
                    to="/dangnhap"
                    className="w-full py-4 bg-apple-blue text-white rounded-2xl font-black uppercase text-sm flex items-center justify-center shadow-lg shadow-apple-blue/20"
                  >
                    Đăng nhập ngay
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
