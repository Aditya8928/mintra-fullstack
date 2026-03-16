import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../features/wishlistSlice";
import { addToCart } from "../features/cartSlice";
import { useNavigate } from "react-router-dom";

function Wishlist() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const handleMoveToCart = (item) => {
    dispatch(addToCart(item));
    dispatch(removeFromWishlist(item._id));
    navigate("/cart");
  };

  return (
    <div className="min-h-[18vh] px-4 md:px-10 py-10 bg-gray-50">
      <h1 className="text-2xl font-bold mb-8 text-center md:text-left">
        My Wishlist ❤️
      </h1>

      {wishlistItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[18vh] text-center">
          <h2 className="text-2xl font-semibold text-gray-700">
            Your Wishlist is Empty
          </h2>
          <p className="text-gray-500 mt-2">
            Start adding products you love ❤️
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-black text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition"
          >
            Go Shopping
          </button>
        </div>
      ) : (
        <div className="grid gap-6">
          {wishlistItems.map((item) => (
            <div
              key={item._id}
              className="flex flex-col sm:flex-row gap-6 bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition duration-300 items-center"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-40 h-40 object-cover rounded-lg"
              />

              {/* Details */}
              <div className="flex-1 text-center sm:text-left">
                <h2 className="font-semibold text-xl">{item.title}</h2>
                <p className="text-gray-500 mt-1">{item.brand}</p>
                <p className="font-bold text-lg mt-2 text-pink-600">
                  ₹ {item.price}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-3 w-full sm:w-auto">
                <button
                  onClick={() => handleMoveToCart(item)}
                  className="bg-black text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition"
                >
                  Move to Cart
                </button>

                <button
                  onClick={() =>
                    dispatch(removeFromWishlist(item._id))
                  }
                  className="border border-red-500 text-red-500 px-6 py-2 rounded-lg hover:bg-red-500 hover:text-white transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;