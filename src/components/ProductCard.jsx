import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useAuth();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Default options for quick add
    const defaultColor = product.colors && product.colors.length > 0 ? product.colors[0] : '';
    const defaultStorage = product.storage && product.storage.length > 0 ? product.storage[0] : '';
    const cartId = `${product.id}-${defaultColor}-${defaultStorage}`.replace(/\s/g, '-');
    const nameWithOpts = `${product.name} (${defaultColor}${defaultStorage ? ' - ' + defaultStorage : ''})`;

    try {
      addToCart({
        id: cartId,
        name: nameWithOpts,
        price: product.price,
        image: product.image,
        originalId: product.id
      });
      // Simple visual feedback could be added here
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col justify-between group h-full border border-gray-100"
    >
      <Link to={`/sanpham/${product.id}`} className="flex flex-col items-center">
        <div className="relative w-full aspect-square mb-6 overflow-hidden rounded-2xl bg-gray-50 flex items-center justify-center p-4">
          <motion.img 
            whileHover={{ scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 300 }}
            src={product.image} 
            alt={product.name} 
            className="max-h-full object-contain drop-shadow-xl"
          />
        </div>
        <h3 className="text-lg font-bold text-gray-800 text-center line-clamp-2 min-h-[3.5rem] group-hover:text-apple-blue transition-colors">
          {product.name}
        </h3>
        <p className="text-2xl font-black text-apple-red mt-2 mb-6 italic tracking-tighter">
          {product.price}
        </p>
      </Link>

      <div className="flex flex-col gap-3">
        <Link 
          to={`/sanpham/${product.id}`} 
          className="btn-primary text-center py-2.5 text-sm"
        >
          Xem chi tiết
        </Link>
        <button 
          onClick={handleAddToCart}
          className="bg-apple-gold text-gray-900 font-bold py-2.5 rounded-full text-sm hover:bg-yellow-500 transition-colors active:scale-95 shadow-sm"
        >
          Thêm vào giỏ
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
