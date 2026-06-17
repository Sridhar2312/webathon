import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import MainLayout from './components/layout/MainLayout';
import PageTransition from './components/layout/PageTransition';
import Home from './pages/Home';
import Discover from './pages/Discover';
import ItemDetails from './pages/ItemDetails';
import ListItem from './pages/ListItem';
import JuniorKits from './pages/JuniorKits';
import Chat from './pages/Chat';
import Dashboard from './pages/Dashboard';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/admin/AdminDashboard';
import Cart from './pages/cart/Cart';
import Checkout from './pages/checkout/Checkout';

// Wrapper to access location hook
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/register" element={<PageTransition><Register /></PageTransition>} />

        <Route path="/" element={<MainLayout />}>
          <Route index element={<PageTransition><Home /></PageTransition>} />
          <Route path="discover" element={<PageTransition><Discover /></PageTransition>} />
          <Route path="item/:id" element={<PageTransition><ItemDetails /></PageTransition>} />
          <Route path="list-item" element={<PageTransition><ListItem /></PageTransition>} />
          <Route path="junior-kits" element={<PageTransition><JuniorKits /></PageTransition>} />
          <Route path="messages" element={<PageTransition><Chat /></PageTransition>} />
          <Route path="profile" element={<PageTransition><Dashboard /></PageTransition>} />
          <Route path="admin" element={<PageTransition><AdminDashboard /></PageTransition>} />
          <Route path="cart" element={<PageTransition><Cart /></PageTransition>} />
          <Route path="checkout" element={<PageTransition><Checkout /></PageTransition>} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

import ScrollToTop from './components/layout/ScrollToTop';

import { ChatProvider } from './context/ChatContext';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ChatProvider>
          <Router>
            <ScrollToTop />
            <AnimatedRoutes />
          </Router>
        </ChatProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
