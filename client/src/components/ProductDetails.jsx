import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p) => p._id === id);
        setProduct(found);
      });
  }, [id]);

  if (!product) return <h2 style={{ padding: 20 }}>Loading...</h2>;

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="pd-container">
      <div className="pd-left">
        <img
          src={
            product.image ||
            "https://via.placeholder.com/400x300?text=Product"
          }
          alt={product.name}
        />
      </div>

      <div className="pd-right">
        <h1>{product.name}</h1>
        <h2>₹ {product.price}</h2>

        <p>{product.description || "No description available."}</p>

        <div className="pd-qty">
          <label>Quantity:</label>
          <input
            type="number"
            value={qty}
            min="1"
            onChange={(e) => setQty(Number(e.target.value))}
          />
        </div>

        <button className="pd-btn" onClick={handleAdd}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;