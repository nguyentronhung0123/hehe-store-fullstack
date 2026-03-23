import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { useAuth } from '../context/AuthContext';
import { Check } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useAuth();
  
  const product = products.find(p => p.id === parseInt(id));
  
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedStorage, setSelectedStorage] = useState('');
  const [currentPrice, setCurrentPrice] = useState(0);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0] || '');
      setSelectedStorage(product.storage[0] || '');
      setCurrentPrice(parsePrice(product.price));
    } else {
      navigate('/');
    }
  }, [product, navigate]);

  const parsePrice = (priceStr) => parseInt(priceStr.replace(/\./g, '').replace('đ', ''));
  const formatPrice = (price) => price.toLocaleString('vi-VN') + 'đ';

  const handleStorageSelect = (storage, index) => {
    setSelectedStorage(storage);
    const basePrice = parsePrice(product.price);
    setCurrentPrice(basePrice + (index * 2000000));
  };

  const handleAddToCart = () => {
    const cartId = `${product.id}-${selectedColor}-${selectedStorage}`.replace(/\s/g, '-');
    const nameWithOpts = `${product.name} (${selectedColor}${selectedStorage ? ' - ' + selectedStorage : ''})`;

    try {
      addToCart({
        id: cartId,
        name: nameWithOpts,
        price: formatPrice(currentPrice),
        image: product.image,
        originalId: product.id
      });
      alert(`Đã thêm "${nameWithOpts}" vào giỏ hàng!`);
    } catch (err) {
      alert(err.message);
      if (err.message.includes('đăng nhập')) navigate('/dangnhap');
    }
  };

  if (!product) return null;

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] shadow-xl overflow-hidden flex flex-col lg:flex-row p-6 md:p-12 lg:p-16 gap-10 md:gap-16 border border-gray-100 mt-10">
        {/* Left: Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex items-center justify-center bg-gray-50 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12"
        >
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full max-w-[320px] md:max-w-md object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
          />
        </motion.div>

        {/* Right: Info */}
        <div className="flex-1 space-y-6 md:space-y-10">
          <div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-gray-900 mb-2 leading-tight italic uppercase">{product.name}</h1>
            <div className="flex items-center gap-4">
              <span className="text-apple-blue font-bold text-sm bg-apple-blue/10 px-3 py-1 rounded-full uppercase tracking-widest">Chính hãng Apple</span>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Mã SP: {id}</p>
            </div>
          </div>

          {/* Colors */}
          {product.colors.length > 0 && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Màu sắc</h4>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-6 py-3 rounded-2xl border-2 transition-all duration-300 font-bold text-sm ${
                      selectedColor === color 
                        ? 'border-apple-blue bg-blue-50 text-apple-blue shadow-md' 
                        : 'border-gray-100 hover:border-gray-300 text-gray-600'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Storage */}
          {product.storage.length > 0 && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Dung lượng</h4>
              <div className="flex flex-wrap gap-3">
                {product.storage.map((storage, index) => (
                  <button
                    key={storage}
                    onClick={() => handleStorageSelect(storage, index)}
                    className={`px-6 py-3 rounded-2xl border-2 transition-all duration-300 font-bold text-sm flex items-center gap-2 ${
                      selectedStorage === storage 
                        ? 'border-apple-blue bg-blue-50 text-apple-blue shadow-md' 
                        : 'border-gray-100 hover:border-gray-300 text-gray-600'
                    }`}
                  >
                    {selectedStorage === storage && <Check size={16} />}
                    {storage}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price */}
          <div className="pt-8 border-t border-gray-100">
            <motion.div 
              key={currentPrice}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-black text-apple-red italic tracking-tighter"
            >
              {formatPrice(currentPrice)}
            </motion.div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="flex-[2] bg-apple-blue text-white font-black py-5 rounded-2xl md:rounded-[1.5rem] hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 active:scale-[0.98] uppercase tracking-widest">
              Mua ngay
            </button>
            <button 
              onClick={handleAddToCart}
              className="flex-1 border-2 border-apple-blue text-apple-blue font-black py-5 rounded-2xl md:rounded-[1.5rem] hover:bg-blue-50 transition-all active:scale-[0.98] uppercase tracking-widest"
            >
              Giỏ hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
