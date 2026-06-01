import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCartStore } from '../store/cartStore';
import api from '../api/axios';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotal, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    latitude: null as number | null,
    longitude: null as number | null,
  });

  const handleLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData((prev) => ({
            ...prev,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          }));
        },
        (error) => {
          alert('Geolokatsiyani aniqlashda xatolik: ' + error.message);
        }
      );
    } else {
      alert('Brauzeringiz geolokatsiyani qo\'llab-quvvatlamaydi');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      alert('Savat bo\'sh!');
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        customerName: formData.name,
        customerPhone: formData.phone,
        customerAddress: formData.address,
        geolocation:
          formData.latitude && formData.longitude
            ? {
                latitude: formData.latitude,
                longitude: formData.longitude,
                googleMapsUrl: `https://www.google.com/maps?q=${formData.latitude},${formData.longitude}`,
              }
            : undefined,
        items: items.map((item) => ({
          productId: item.id,
          productName: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        total: getTotal(),
      };

      await api.post('/orders', orderData);

      clearCart();
      alert('Buyurtmangiz qabul qilindi! Tez orada aloqaga chiqamiz.');
      navigate('/');
    } catch (error) {
      console.error('Buyurtma yaratishda xatolik:', error);
      alert('Buyurtma yaratishda xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Savat bo'sh</h2>
        <p className="text-gray-600 mb-8">Avval mahsulotlarni savatga qo'shing!</p>
        <button
          onClick={() => navigate('/products')}
          className="bread-gradient text-white px-8 py-4 rounded-full text-lg font-medium"
        >
          Mahsulotlarni ko'rish
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <motion.h1
        className="text-4xl font-bold text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        📝 Buyurtma berish
      </motion.h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2">Ismingiz</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ismingizni kiriting"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Telefon raqamingiz</label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="+998 90 123 45 67"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Manzil</label>
          <textarea
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
            rows={3}
            placeholder="To'liq manzilingizni kiriting"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Geolokatsiya</label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleLocation}
              className="flex-1 bg-blue-500 text-white py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors"
            >
              📍 Joylashuvni aniqlash
            </button>
            {formData.latitude && (
              <div className="flex-1 bg-green-50 text-green-700 py-3 rounded-xl text-center font-medium">
                ✅ Aniqlandi!
              </div>
            )}
          </div>
        </div>

        <div className="border-t pt-6">
          <div className="flex justify-between text-2xl font-bold mb-6 bread-gradient bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl">
            <span>Jami:</span>
            <span>{getTotal().toLocaleString()} so'm</span>
          </div>
        </div>

        <motion.button
          type="submit"
          disabled={loading}
          className="w-full bread-gradient text-white py-4 rounded-xl text-xl font-bold hover:shadow-lg transition-shadow disabled:opacity-50"
          whileTap={{ scale: 0.98 }}
        >
          {loading ? 'Yuborilmoqda...' : '✅ Buyurtmani tasdiqlash'}
        </motion.button>
      </form>
    </div>
  );
};

export default Checkout;
