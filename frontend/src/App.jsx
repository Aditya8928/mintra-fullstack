import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./pages/Footer.jsx";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// User Pages
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders.jsx";
import SearchPage from "./pages/SearchPage";
import ProductDetails from "./pages/ProductDetails";


// Admin Pages
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminCreateProduct from "./pages/Admin/AdminCreateProduct";
import AdminCreateUser from "./pages/Admin/AdminCreateUser";
import AdminEditProduct from "./pages/Admin/AdminEditProduct";

// Route Protection
import PrivateRoute from "./components/PrivateRoute";
import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
     

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* 🔐 User Protected Routes */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />

        <Route
          path="/wishlist"
          element={
            <PrivateRoute>
              <Wishlist />
            </PrivateRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <PrivateRoute>
              <Checkout />
            </PrivateRoute>
          }
        />
        <Route
  path="/orders"
  element={
    <PrivateRoute>
      <Orders />
    </PrivateRoute>
  }
/>

        {/* 🔐 Admin Protected Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/create-product"
          element={
            <AdminRoute>
              <AdminCreateProduct />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/create-user"
          element={
            <AdminRoute>
              <AdminCreateUser />
            </AdminRoute>
          }
        />
<Route
  path="/admin/product/:id/edit"
  element={
    <AdminRoute>
      <AdminEditProduct />
    </AdminRoute>
  }
/>
        {/* Optional: 404 Page */}
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>

       <Footer/>
    </BrowserRouter>
  );
}

export default App;