import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Layout } from 'antd';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import useAuthStore from './store/useAuthStore';
import { LocationProvider } from './context/LocationContext';

import Deals from './pages/Deals';
import CustomerService from './pages/CustomerService';
import GiftCards from './pages/GiftCards';
import OrderDetail from './pages/OrderDetail';
import Sell from './pages/Sell';

const { Content, Footer } = Layout;

const PrivateRoute = ({ children }) => {
  const { user } = useAuthStore();
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <LocationProvider>
      <Router>
        <Layout style={{ minHeight: '100vh' }}>
          <Header />
          <Content className="container" style={{ padding: '32px 24px', flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/deals" element={<Deals />} />
              <Route path="/customer-service" element={<CustomerService />} />
              <Route path="/gift-cards" element={<GiftCards />} />
              <Route path="/sell" element={<Sell />} />
              <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
              <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
              <Route path="/orders" element={<PrivateRoute><Orders /></PrivateRoute>} />
              <Route path="/order/:id" element={<PrivateRoute><OrderDetail /></PrivateRoute>} />
            </Routes>
          </Content>
          <Footer style={{ textAlign: 'center', background: 'var(--bg-card)', color: 'var(--text-secondary)', borderTop: '1px solid var(--border)', padding: '20px' }}>
            <span style={{ color: 'var(--accent)', fontWeight: '700' }}>TechDistrict</span> ©{new Date().getFullYear()} — Your Tech Destination
          </Footer>
          <Toaster />
        </Layout>
      </Router>
    </LocationProvider>
  );
}

export default App;
