import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUsers, FaBoxOpen, FaShoppingCart } from "react-icons/fa";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [userCount, setUserCount] = useState(0);
  const [productCount, setProductCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);

  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const token = userInfo?.token;

  // ✅ Fetch All Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Products List
        const productRes = await axios.get(
          "http://localhost:5000/api/products"
        );
        setProducts(productRes.data);

        // Users Count
        const userRes = await axios.get(
          "http://localhost:5000/api/users/count",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setUserCount(userRes.data.count);

        // Products Count
        const productCountRes = await axios.get(
          "http://localhost:5000/api/products/count",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setProductCount(productCountRes.data.count);

        // Orders Count
        const orderRes = await axios.get(
          "http://localhost:5000/api/orders/count",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setOrderCount(orderRes.data.count);

      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [token]);

  // ✅ Delete Product
  const deleteHandler = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(
          `http://localhost:5000/api/products/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setProducts(products.filter((p) => p._id !== id));
        setProductCount(productCount - 1);

      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-gray-700 text-white p-6">
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>

        <ul className="space-y-4">
          <li>
            <Link to="/admin/dashboard" className="hover:text-pink-400">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/admin/create-product" className="hover:text-pink-400">
              Add Product
            </Link>
          </li>
          <li>
            <Link to="/admin/create-user" className="hover:text-pink-400">
              Add User
            </Link>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6 mb-10">

          <div className="bg-white p-6 rounded-lg shadow-md flex items-center gap-4">
            <FaUsers className="text-3xl text-blue-500" />
            <div>
              <p className="text-gray-500">Total Users</p>
              <h3 className="text-xl font-bold">{userCount}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md flex items-center gap-4">
            <FaBoxOpen className="text-3xl text-green-500" />
            <div>
              <p className="text-gray-500">Total Products</p>
              <h3 className="text-xl font-bold">{productCount}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md flex items-center gap-4">
            <FaShoppingCart className="text-3xl text-pink-500" />
            <div>
              <p className="text-gray-500">Total Orders</p>
              <h3 className="text-xl font-bold">{orderCount}</h3>
            </div>
          </div>

        </div>

        {/* Product List */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">All Products</h2>

          {products.length === 0 ? (
            <p>No Products Found</p>
          ) : (
            products.map((product) => (
              <div
                key={product._id}
                className="flex justify-between items-center border-b py-3"
              >
                <div>
                  <h3 className="font-semibold">{product.title}</h3>
                  <p className="text-gray-500">₹ {product.price}</p>
                </div>

                <div className="space-x-3">
                  <button
                    onClick={() =>
                      navigate(`/admin/product/${product._id}/edit`)
                    }
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteHandler(product._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;