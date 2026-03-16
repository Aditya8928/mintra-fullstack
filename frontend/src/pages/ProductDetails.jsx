import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";

import { addToCart } from "../features/cartSlice";
import { addToWishlist } from "../features/wishlistSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/products/${id}`
        );
        setProduct(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product) return <h2 className="text-center mt-10">Loading...</h2>;

  return (
  <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
      
      {/* Image Section */}
      <div className="w-full">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-[300px] sm:h-[400px] md:h-[450px] object-cover rounded-lg shadow-md"
        />
      </div>

      {/* Details Section */}
      <div className="flex flex-col justify-start">
        <h1 className="text-2xl sm:text-3xl font-bold">
          {product.title}
        </h1>

        <p className="text-gray-600 mt-3 text-sm sm:text-base leading-relaxed">
          {product.description}
        </p>

        <p className="text-2xl font-semibold mt-5 text-black">
          ₹{product.price}
        </p>

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => dispatch(addToCart(product))}
            className="w-full sm:w-auto bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition"
          >
            Add to Cart
          </button>

          <button
            onClick={() => dispatch(addToWishlist(product))}
            className="w-full sm:w-auto border border-black px-6 py-3 rounded-md hover:bg-gray-100 transition"
          >
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  </div>
);
}

export default ProductDetails;