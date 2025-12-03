import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Auth/Login';
import MainLayout from './components/layout/MainLayout';
import ProductList from './pages/Products/ProductList';
import CustomerList from './pages/Customers/CustomerList';
import OrderList from './pages/Orders/OrderList';
import ImportGoods from './pages/Inventory/ImportGoods';
import Dashboard from './pages/Dashboard/Dashboard';
// Import AuthProvider
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    // Bọc toàn bộ ứng dụng trong AuthProvider để các component con có thể dùng useAuth()
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          
          <Route path="/admin" element={<MainLayout />}>
            <Route index element={<Navigate to="/admin/products" replace />} />
            <Route path="products" element={<ProductList />} />
            <Route path="customers" element={<CustomerList />} />
            <Route path="orders" element={<OrderList />} />
            <Route path="import" element={<ImportGoods />} />
            <Route path="dashboard" element={<Dashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;