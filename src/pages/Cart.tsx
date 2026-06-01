import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCartStore } from '../store/cartStore';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, getTotal } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <motion.div
          className="text-8xl mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          🛒
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Savat bo'sh</h2>
        <p className="text-gray-600 mb-8">Mahsulotlar sahifasiga o'ting va xarid qiling!</p>
        <Link
          to="/products"
          className="inline-block bread-gradient text-white px-8 py-4 rounded-full text-lg font-medium hover:shadow-lg transition-shadow"
        >
          Mahsulotlarni ko'rish
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-8">🛒 Savat</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg p-4 flex items-center gap-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-xl"
              />
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                <p className="text-primary font-bold text-lg">{item.price.toLocaleString()} so'm</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-xl font-bold"
                >
                  -
                </button>
                <span className="text-xl font-bold w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-xl font-bold"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 text-2xl"
              >
                🗑
              </button>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Jami</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-lg">
                <span>Mahsulotlar soni:</span>
                <span className="font-bold">{items.reduce((sum, item) => sum + item.quantity, 0)} dona</span>
              </div>
              <div className="flex justify-between text-2xl font-bold bread-gradient bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl">
                <span>Jami:</span>
                <span>{getTotal().toLocaleString()} so'm</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="block w-full bread-gradient text-white text-center py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-shadow"
            >
              Buyurtma berish →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
