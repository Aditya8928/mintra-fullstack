import { addToCart } from "../api/cartApi";

const ProductCard = ({ product }) => {

  const handleAddToCart = async () => {
    try {
      await addToCart(product._id);
      alert("Added to cart");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <button onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;