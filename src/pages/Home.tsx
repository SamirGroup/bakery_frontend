import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products?isNew=true&limit=4');
        setProducts(response.data);
      } catch (error) {
        console.error('Mahsulotlarni yuklashda xatolik:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bread-gradient rounded-3xl overflow-hidden mb-12">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBtLTEgMGExIDEgMCAxIDAgMiAwYTEgMSAwIDEgMCAtMiAwIiBmaWxsPSJ3aGl0ZSIvPjwvZz48L3N2Zz4=')]"></div>
        </div>
        <div className="relative container mx-auto px-8 py-16 md:py-24 text-center">
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            🥖 Bunyod Non
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-white mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Mazali va sifatli nonlar - sizning oilangiz uchun!
          </motion.p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/products"
              className="inline-block bg-white text-primary px-8 py-4 rounded-full text-lg font-bold hover:bg-yellow-50 transition-colors shadow-lg"
            >
              Mahsulotlarni ko'rish 🛒
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-800">✨ Yangi Mahsulotlar</h2>
          <Link
            to="/products"
            className="text-primary font-medium hover:underline"
          >
            Barchasi →
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} {...product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-xl">Hozircha mahsulotlar yo'q</p>
          </div>
        )}
      </section>

      {/* Features */}
      <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          className="text-center p-6 bg-white rounded-2xl shadow-lg"
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-5xl mb-4">🚚</div>
          <h3 className="text-xl font-bold mb-2">Tez yetkazib berish</h3>
          <p className="text-gray-600">Buyurtmangizni tez orada yetkazib beramiz</p>
        </motion.div>

        <motion.div
          className="text-center p-6 bg-white rounded-2xl shadow-lg"
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-5xl mb-4">🌾</div>
          <h3 className="text-xl font-bold mb-2">Sifatli mahsulotlar</h3>
          <p className="text-gray-600">Faqat eng yaxshi xom ashyodan tayyorlanadi</p>
        </motion.div>

        <motion.div
          className="text-center p-6 bg-white rounded-2xl shadow-lg"
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-5xl mb-4">💳</div>
          <h3 className="text-xl font-bold mb-2">Qulay to'lov</h3>
          <p className="text-gray-600">Naqd va kartaga to'lov imkoniyati</p>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
