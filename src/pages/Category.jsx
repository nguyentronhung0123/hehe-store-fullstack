import React, { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ChevronRight, LayoutGrid, List, SearchX } from 'lucide-react';

const Category = () => {
  const { category } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState(category);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'iphone', name: 'iPhone', icon: '📱' },
    { id: 'macbook', name: 'MacBook', icon: '💻' },
    { id: 'ipad', name: 'iPad', icon: '📟' },
    { id: 'phukien', name: 'Phụ kiện', icon: '🎧' },
  ];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get('search');
    setSearchQuery(search || '');

    setActiveCategory(category);
    
    let result = products;

    // Filter by category
    if (category !== 'all') {
      result = result.filter(p => p.category === category);
    }

    // Filter by search query
    if (search) {
      const query = search.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query)
      );
    }

    setFilteredProducts(result);
    window.scrollTo(0, 0);
  }, [category, location.search]);

  const currentCategoryName = categories.find(c => c.id === activeCategory)?.name || 'Tất cả sản phẩm';

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 font-medium">
        <Link to="/" className="hover:text-apple-blue transition-colors">Trang chủ</Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 font-bold">{currentCategoryName}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-10 mt-10">
        {/* Sidebar Filter - Desktop & Mobile Drawer */}
        <aside className="lg:w-1/4 space-y-8">
          {/* Active Search Badge */}
          <AnimatePresence>
            {searchQuery && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-apple-blue/10 p-6 rounded-3xl border border-apple-blue/20 flex flex-col gap-3"
              >
                <span className="text-xs font-black uppercase tracking-widest text-apple-blue italic">Kết quả tìm kiếm</span>
                <div className="flex items-center justify-between">
                  <h4 className="text-xl font-bold text-gray-900 truncate">"{searchQuery}"</h4>
                  <Link to={location.pathname} className="p-2 bg-white rounded-xl text-gray-400 hover:text-red-500 transition-colors">
                    <SearchX size={18} />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100 hidden lg:block">
            <h3 className="text-xl font-black mb-8 italic uppercase border-l-4 border-apple-blue pl-4">Danh mục</h3>
            <div className="space-y-3">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/danhmuc/${cat.id}`}
                  className={`flex items-center justify-between p-4 rounded-2xl transition-all font-bold group ${
                    activeCategory === cat.id 
                    ? 'bg-apple-blue text-white shadow-lg shadow-apple-blue/20' 
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xl">{cat.icon}</span>
                    {cat.name}
                  </span>
                  <ChevronRight size={16} className={`transition-transform group-hover:translate-x-1 ${activeCategory === cat.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-apple-gold/10 to-yellow-500/10 p-8 rounded-[2rem] border border-apple-gold/20">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Filter size={20} className="text-apple-gold" />
              Lọc sản phẩm
            </h3>
            <div className="space-y-6">
              <div>
                <p className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">Mức giá</p>
                <div className="space-y-2">
                  {['Dưới 10 triệu', '10 - 20 triệu', '20 - 30 triệu', 'Trên 30 triệu'].map((price, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-5 h-5 rounded-lg border-gray-300 text-apple-blue focus:ring-apple-blue transition-all" />
                      <span className="text-gray-600 group-hover:text-gray-900 transition-colors">{price}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:w-3/4">
          <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10 bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100">
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-gray-900 uppercase italic mb-1">{currentCategoryName}</h1>
              <p className="text-gray-400 font-medium text-sm md:text-base">{filteredProducts.length} sản phẩm được tìm thấy</p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              {/* Mobile Category Select */}
              <div className="lg:hidden w-full">
                <select 
                  value={activeCategory}
                  onChange={(e) => navigate(`/danhmuc/${e.target.value}`)}
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 font-bold text-sm focus:ring-2 focus:ring-apple-blue transition-all"
                >
                  <option value="all">Tất cả sản phẩm</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto justify-between">
                <div className="flex bg-gray-100 p-1 rounded-xl">
                  <button className="p-2 bg-white rounded-lg shadow-sm text-apple-blue"><LayoutGrid size={18} /></button>
                  <button className="p-2 text-gray-400 hover:text-gray-600"><List size={18} /></button>
                </div>
                <select className="bg-gray-100 border-none rounded-xl px-4 py-2.5 font-bold text-sm focus:ring-2 focus:ring-apple-blue transition-all">
                  <option>Mới nhất</option>
                  <option>Giá thấp đến cao</option>
                  <option>Giá cao đến thấp</option>
                </select>
              </div>
            </div>
          </header>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
              <p className="text-2xl font-bold text-gray-400">Không tìm thấy sản phẩm nào</p>
              <Link to="/" className="text-apple-blue font-bold mt-4 inline-block hover:underline">Quay lại trang chủ</Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Category;
