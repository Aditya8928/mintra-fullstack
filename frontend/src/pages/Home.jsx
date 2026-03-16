import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../features/cartSlice";
import { addToWishlist } from "../features/wishlistSlice";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex justify-center items-center text-2xl font-semibold">
        Loading Products...
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen px-4 md:px-8 py-8">
      {/* <h1 className="text-3xl font-bold mb-8 text-center md:text-left">
        Latest Products
      </h1> */}

      {/* ✅ Responsive Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {products.map((item) => (
          <div
            key={item._id}
            onClick={() => navigate(`/product/${item._id}`)}
            className="bg-white rounded-xl shadow hover:shadow-xl transition duration-300 relative cursor-pointer group overflow-hidden"
          >
            {/* ❤️ Wishlist */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                dispatch(addToWishlist(item));
              }}
              className="absolute top-3 right-3 text-xl text-red-500 z-10"
            >
              ❤️
            </button>

            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Info */}
            <div className="p-4">
              <h4 className="font-semibold text-lg truncate">
                {item.title}
              </h4>
              <p className="font-bold text-pink-600 text-xl mt-2">
                ₹{item.price}
              </p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(addToCart(item));
                }}
                className="w-full mt-4 bg-black text-white py-2 rounded-lg hover:bg-pink-600 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;