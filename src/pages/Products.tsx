import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  isNew?: boolean;
}

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  const categories = [
    { value: 'all', label: 'Barchasi' },
    { value: 'classic', label: 'Klassik' },
    { value: 'special', label: 'Maxsus' },
    { value: 'meat', label: 'Go\'shtli' },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        setProducts(response.data);
        setFilteredProducts(response.data);
      } catch (error) {
        console.error('Mahsulotlarni yuklashda xatolik:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === category));
    }
  }, [category, products]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      <motion.h1
        className="text-4xl font-bold text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🥖 Barcha Mahsulotlar
      </motion.h1>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {categories.map((cat) => (
          <motion.button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={`px-6 py-3 rounded-full font-medium transition-colors ${
              category === cat.value
                ? 'bread-gradient text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            {cat.label}
          </motion.button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} {...product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-xl">Ushbu kategoriyada mahsulotlar topilmadi</p>
        </div>
      )}
    </div>
  );
};

export default Products;
