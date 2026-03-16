import axios from "axios";

export const addToCart = async (productId) => {
  const token = localStorage.getItem("token");

  return axios.post(
    "http://localhost:5000/api/cart",
    { productId },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};