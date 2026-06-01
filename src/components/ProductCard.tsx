import { motion } from 'framer-motion';
import { useCartStore } from '../store/cartStore';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  isNew?: boolean;
}

const ProductCard = ({ id, name, price, image, category, isNew }: ProductCardProps) => {
  const addToCart = useCartStore((state) => state.addToCart);

  const categoryNames: Record<string, string> = {
    classic: 'Klassik',
    special: 'Maxsus',
    meat: 'Go\'shtli',
  };

  const categoryColors: Record<string, string> = {
    classic: 'bg-gray-600',
    special: 'bg-purple-600',
    meat: 'bg-red-600',
  };

  const handleAddToCart = () => {
    addToCart({ _id: id, name, price, image, category });
  };

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
      whileHover={{ scale: 1.05, y: -10 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover"
        />
        {isNew && (
          <span className="absolute top-2 left-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            ✨ Yangi
          </span>
        )}
        <span
          className={`absolute top-2 right-2 text-white px-3 py-1 rounded-full text-sm font-medium ${
            categoryColors[category]
          }`}
        >
          {categoryNames[category]}
        </span>
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{name}</h3>
        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold text-primary">{price.toLocaleString()} so'm</p>
        </div>
        <motion.button
          onClick={handleAddToCart}
          className="w-full mt-4 bg-primary text-white py-3 rounded-xl font-medium hover:bg-yellow-600 transition-colors"
          whileTap={{ scale: 0.95 }}
        >
          🛒 Savatga qo'shish
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
