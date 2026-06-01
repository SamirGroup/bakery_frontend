import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../api/axios';
import Loading from '../components/Loading';

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  isNew: boolean;
}

interface Order {
  _id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  geolocation?: {
    latitude: number;
    longitude: number;
    googleMapsUrl: string;
  };
  items: any[];
  total: number;
  status: string;
  createdAt: string;
}

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    image: '',
    category: 'classic',
    isNew: false,
  });

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Mahsulotlarni yuklashda xatolik:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Buyurtmalarni yuklashda xatolik:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const productData = {
        name: productForm.name,
        price: parseInt(productForm.price),
        image: productForm.image,
        category: productForm.category,
        isNew: productForm.isNew,
      };

      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, productData);
      } else {
        await api.post('/products', productData);
      }

      setShowProductForm(false);
      setEditingProduct(null);
      setProductForm({ name: '', price: '', image: '', category: 'classic', isNew: false });
      fetchProducts();
    } catch (error) {
      console.error('Mahsulot yaratishda xatolik:', error);
      alert('Xatolik yuz berdi');
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      price: product.price.toString(),
      image: product.image,
      category: product.category,
      isNew: product.isNew,
    });
    setShowProductForm(true);
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Rostdan ham o\'chirmoqchimisiz?')) return;

    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (error) {
      console.error('Mahsulotni o\'chirishda xatolik:', error);
      alert('Xatolik yuz berdi');
    }
  };

  const handleUpdateOrderStatus = async (id: string, status: string) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      fetchOrders();
    } catch (error) {
      console.error('Statusni yangilashda xatolik:', error);
      alert('Xatolik yuz berdi');
    }
  };

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-500',
    preparing: 'bg-blue-500',
    ready: 'bg-green-500',
    delivered: 'bg-gray-500',
    cancelled: 'bg-red-500',
  };

  const statusNames: Record<string, string> = {
    pending: 'Kutilmoqda',
    preparing: 'Tayyorlanmoqda',
    ready: 'Tayyor',
    delivered: 'Yetkazildi',
    cancelled: 'Bekor qilindi',
  };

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
        👨‍💼 Admin Panel
      </motion.h1>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-8 py-3 rounded-full font-medium transition-colors ${
            activeTab === 'products' ? 'bread-gradient text-white' : 'bg-white text-gray-700'
          }`}
        >
          🥖 Mahsulotlar
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-8 py-3 rounded-full font-medium transition-colors ${
            activeTab === 'orders' ? 'bread-gradient text-white' : 'bg-white text-gray-700'
          }`}
        >
          📦 Buyurtmalar
        </button>
      </div>

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div>
          <button
            onClick={() => {
              setShowProductForm(true);
              setEditingProduct(null);
              setProductForm({ name: '', price: '', image: '', category: 'classic', isNew: false });
            }}
            className="mb-6 bread-gradient text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-shadow"
          >
            + Yangi mahsulot qo'shish
          </button>

          {/* Product Form Modal */}
          {showProductForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <motion.div
                className="bg-white rounded-2xl p-8 w-full max-w-md"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <h2 className="text-2xl font-bold mb-6">
                  {editingProduct ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo\'shish'}
                </h2>
                <form onSubmit={handleProductSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Nomi</label>
                    <input
                      type="text"
                      required
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Narxi (so'm)</label>
                    <input
                      type="number"
                      required
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Rasm URL</label>
                    <input
                      type="url"
                      required
                      value={productForm.image}
                      onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Kategoriya</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl"
                    >
                      <option value="classic">Klassik</option>
                      <option value="special">Maxsus</option>
                      <option value="meat">Go'shtli</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="isNew"
                      checked={productForm.isNew}
                      onChange={(e) => setProductForm({ ...productForm, isNew: e.target.checked })}
                      className="w-5 h-5"
                    />
                    <label htmlFor="isNew" className="text-gray-700 font-medium">
                      Yangi mahsulot
                    </label>
                  </div>
                  <div className="flex gap-4 mt-6">
                    <button
                      type="submit"
                      className="flex-1 bread-gradient text-white py-3 rounded-xl font-medium"
                    >
                      Saqlash
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowProductForm(false)}
                      className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-xl font-medium"
                    >
                      Bekor qilish
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product._id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold">{product.name}</h3>
                    {product.isNew && <span className="text-green-500 text-sm">✨ Yangi</span>}
                  </div>
                  <p className="text-primary font-bold text-xl mb-4">
                    {product.price.toLocaleString()} so'm
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditProduct(product)}
                      className="flex-1 bg-blue-500 text-white py-2 rounded-lg text-sm"
                    >
                      Tahrirlash
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product._id)}
                      className="flex-1 bg-red-500 text-white py-2 rounded-lg text-sm"
                    >
                      O'chirish
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {orders.map((order, index) => (
            <motion.div
              key={order._id}
              className="bg-white rounded-2xl shadow-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold mb-2">{order.customerName}</h3>
                  <p className="text-gray-600">📱 {order.customerPhone}</p>
                  <p className="text-gray-600">📍 {order.customerAddress}</p>
                  {order.geolocation?.googleMapsUrl && (
                    <a
                      href={order.geolocation.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline text-sm"
                    >
                      🗺 Geolokatsiyani ko'rish
                    </a>
                  )}
                </div>
                <span
                  className={`${statusColors[order.status]} text-white px-4 py-2 rounded-full font-medium`}
                >
                  {statusNames[order.status]}
                </span>
              </div>

              <div className="border-t pt-4 mb-4">
                <h4 className="font-bold mb-2">Buyurtma:</h4>
                <ul className="space-y-1 text-gray-700">
                  {order.items.map((item: any, idx: number) => (
                    <li key={idx}>
                      {item.productName || item.name} - {item.quantity} dona x{' '}
                      {item.price.toLocaleString()} so'm
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-2xl font-bold bread-gradient">
                  Jami: {order.total.toLocaleString()} so'm
                </p>
                <p className="text-gray-500 text-sm">
                  {new Date(order.createdAt).toLocaleString('ru-RU')}
                </p>
              </div>

              <div className="mt-4 flex gap-2">
                <select
                  value={order.status}
                  onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="pending">Kutilmoqda</option>
                  <option value="preparing">Tayyorlanmoqda</option>
                  <option value="ready">Tayyor</option>
                  <option value="delivered">Yetkazildi</option>
                  <option value="cancelled">Bekor qilindi</option>
                </select>
              </div>
            </motion.div>
          ))}

          {orders.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-xl">Hozircha buyurtmalar yo'q</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
