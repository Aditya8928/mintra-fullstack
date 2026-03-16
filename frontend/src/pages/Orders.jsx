import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = JSON.parse(localStorage.getItem("userInfo"))?.token;

        const { data } = await axios.get(
          "http://localhost:5000/api/orders",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setOrders(data);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="min-h-[26vh] bg-gray-100 px-4 md:px-10 py-8">

      <h2 className="text-2xl md:text-3xl font-bold mb-8">
        My Orders
      </h2>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-30 text-gray-500">
          <p className="text-lg">No orders yet 😢</p>
          <p className="text-sm mt-2">Start shopping to see your orders here.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">

          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition"
            >

              {/* Top Section */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b pb-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="font-medium text-gray-800">
                    {order._id}
                  </p>
                </div>

                <div className="mt-3 md:mt-0 text-left md:text-right">
                  <p className="text-sm text-gray-500">Total Amount</p>
                  <p className="text-lg font-bold text-pink-600">
                    ₹{order.totalPrice}
                  </p>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-2">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between text-sm text-gray-700"
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Section */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-4 pt-4 border-t text-sm text-gray-600">
                <p>
                  Ordered on:{" "}
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>

                <span className="mt-2 md:mt-0 bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-semibold">
                  Confirmed
                </span>
              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default Orders;