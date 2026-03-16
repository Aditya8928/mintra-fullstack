import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/cartSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Checkout() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    city: "",
    pincode: "",
    addressLine: "",
  });

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleOrder = async () => {
    if (!address.name || !address.phone || !address.addressLine) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      const token = userInfo?.token;

      if (!token) {
        alert("Please login first");
        navigate("/login");
        return;
      }

      const { data } = await axios.post(
        "http://localhost:5000/api/orders",
        {
          items: cartItems.map((item) => ({
            productId: item._id,
            name: item.title,
            quantity: item.quantity,
            price: item.price,
          })),
          totalPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("ORDER SAVED:", data);

      alert("Order Placed Successfully 🎉");

      dispatch(clearCart());
      navigate("/orders");

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Order Failed ❌");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-20 text-2xl font-semibold">
        Your Cart is Empty 😢
      </div>
    );
  }

 return (
  <div className="min-h-screen bg-gray-100 px-4 sm:px-8 py-8">
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* LEFT SECTION */}
      <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="border p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            onChange={(e) =>
              setAddress({ ...address, name: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="border p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            onChange={(e) =>
              setAddress({ ...address, phone: e.target.value })
            }
          />
        </div>

        <input
          type="text"
          placeholder="City"
          className="w-full border p-3 mt-4 rounded-lg focus:ring-2 focus:ring-black outline-none"
          onChange={(e) =>
            setAddress({ ...address, city: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Pincode"
          className="w-full border p-3 mt-4 rounded-lg focus:ring-2 focus:ring-black outline-none"
          onChange={(e) =>
            setAddress({ ...address, pincode: e.target.value })
          }
        />

        <textarea
          placeholder="Full Address"
          rows="4"
          className="w-full border p-3 mt-4 rounded-lg focus:ring-2 focus:ring-black outline-none"
          onChange={(e) =>
            setAddress({ ...address, addressLine: e.target.value })
          }
        />

        {/* Payment */}
        <h3 className="text-lg font-semibold mt-6 mb-3">
          Payment Method
        </h3>

        <div className="flex flex-col sm:flex-row gap-4">
          <label className="flex items-center gap-2 border p-3 rounded-lg cursor-pointer hover:bg-gray-50">
            <input type="radio" name="payment" defaultChecked />
            Cash on Delivery
          </label>

          <label className="flex items-center gap-2 border p-3 rounded-lg cursor-pointer hover:bg-gray-50">
            <input type="radio" name="payment" />
            Online Payment
          </label>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="bg-white p-6 rounded-2xl shadow-lg h-fit sticky top-20">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>

        <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex justify-between text-sm"
            >
              <span>
                {item.title} × {item.quantity}
              </span>
              <span>₹ {item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <hr className="my-4" />

        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>₹ {totalPrice}</span>
        </div>

        <button
          onClick={handleOrder}
          className="w-full mt-6 bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition duration-300"
        >
          Place Order
        </button>
      </div>
    </div>
  </div>
);
}

export default Checkout;