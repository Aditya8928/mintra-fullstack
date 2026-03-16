import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";

function SearchPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const keyword = queryParams.get("keyword");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data } = await axios.get(
          `/api/products/search?keyword=${keyword}`
        );

        console.log("API Response:", data);

        // ✅ Safe handling (array check)
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch products");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    if (keyword) {
      fetchProducts();
    } else {
      setProducts([]);
    }
  }, [keyword]);

  return (
    <div className="px-12 py-8">
      <h2 className="text-2xl font-bold mb-6">
        Search Results for "{keyword}"
      </h2>

      {/* 🔄 Loading */}
      {loading && (
        <p className="text-gray-500 text-lg">Loading...</p>
      )}

      {/* ❌ Error */}
      {!loading && error && (
        <p className="text-red-500 text-lg">{error}</p>
      )}

      {/* 🚫 No Products */}
      {!loading && !error && products.length === 0 && (
        <p className="text-gray-500 text-lg">No products found</p>
      )}

      {/* ✅ Products Grid */}
      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <Link
              key={item._id}
              to={`/product/${item._id}`}
              className="border rounded-md p-4 hover:shadow-lg transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-48 w-full object-cover mb-3"
              />
              <h3 className="font-semibold text-sm">{item.title}</h3>
              <p className="text-gray-500 text-xs">{item.brand}</p>
              <p className="text-pink-600 font-bold mt-1">
                ₹{item.price}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchPage;