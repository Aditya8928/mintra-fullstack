import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../features/cartSlice";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const checkoutHandler = () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (!userInfo) {
      navigate("/login?redirect=checkout");
    } else {
      navigate("/checkout");
    }
  };

  // ✅ EMPTY CART MODERN DESIGN
  if (cartItems.length === 0) {
    return (
      <div className="min-h-[40vh] flex flex-col justify-center items-center bg-gray-50 text-center px-4">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty 😢</h1>
        <p className="text-gray-500 mb-6">
          Looks like you haven’t added anything yet.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen px-4 md:px-10 py-10">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* LEFT SIDE - CART ITEMS */}
        <div className="flex-1 space-y-6">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex flex-col sm:flex-row gap-6 bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full sm:w-32 h-40 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h2 className="font-semibold text-xl">{item.title}</h2>
                <p className="text-gray-500">{item.brand}</p>
                <p className="font-bold mt-2 text-pink-600">
                  ₹ {item.price}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => dispatch(decreaseQuantity(item._id))}
                    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    -
                  </button>

                  <span className="font-medium text-lg">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => dispatch(increaseQuantity(item._id))}
                    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => dispatch(removeFromCart(item._id))}
                  className="text-red-500 mt-3 hover:underline"
                >
                  Remove
                </button>
              </div>

              <div className="font-bold text-lg self-start sm:self-center">
                ₹ {item.price * item.quantity}
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE - ORDER SUMMARY */}
        <div className="lg:w-96 bg-white p-6 rounded-xl shadow-md h-fit lg:sticky lg:top-24">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

          <div className="flex justify-between mb-3">
            <span>Total Items</span>
            <span>
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          </div>

          <div className="flex justify-between mb-5 font-semibold text-lg">
            <span>Total Price</span>
            <span>₹ {totalPrice}</span>
          </div>

          <button
            onClick={checkoutHandler}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-pink-600 transition"
          >
            Proceed To Checkout
          </button>

          <button
            onClick={() => dispatch(clearCart())}
            className="w-full mt-3 border border-red-500 text-red-500 py-2 rounded-lg hover:bg-red-500 hover:text-white transition"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;