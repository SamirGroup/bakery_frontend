import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCartStore } from '../store/cartStore';

const Layout = () => {
  const location = useLocation();
  const itemCount = useCartStore((state) => state.getItemCount());

  const navItems = [
    { path: '/', label: 'Bosh sahifa' },
    { path: '/products', label: 'Mahsulotlar' },
    { path: '/cart', label: 'Savat' },
    { path: '/admin', label: 'Admin' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bread-gradient shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <motion.span
                className="text-4xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🥖
              </motion.span>
              <h1 className="text-2xl font-bold text-white">Bunyod Non</h1>
            </Link>

            <nav className="hidden md:flex space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-white font-medium transition-colors hover:text-yellow-200 ${
                    location.pathname === item.path ? 'underline' : ''
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              to="/cart"
              className="relative bg-white text-primary px-4 py-2 rounded-full font-medium hover:bg-yellow-50 transition-colors"
            >
              🛒 Savat
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg">🥖 Bunyod Non - Sifatli va Mazali Nonlar</p>
          <p className="mt-2 text-yellow-400">Telefon: +998 91 779 77 72</p>
          <p className="mt-4 text-sm text-gray-400">
            © 2024 Bunyod Non. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
