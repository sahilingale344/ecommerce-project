import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="card">

      {/* 🔥 Product Image */}
      <img
        src={
          product.image ||
          "https://via.placeholder.com/200"
        }
        alt={product.name}
        className="card-img"
        onClick={() => navigate(`/product/${product._id}`)}
      />

      <h3 onClick={() => navigate(`/product/${product._id}`)}>
        {product.name}
      </h3>

      <p>₹ {product.price}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;