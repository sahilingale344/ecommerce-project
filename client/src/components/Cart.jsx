import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart({ closeCart }) {
  const { cart, removeFromCart, updateQty } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <div className="cart-panel" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="cart-header">
          <h2>🛒 Your Cart</h2>
          <button onClick={closeCart}>X</button>
        </div>

        {/* Scrollable items */}
        <div className="cart-items">
          {cart.length === 0 && <p>No items in cart</p>}

          {cart.map((item) => (
            <div key={item._id} className="cart-item">
              <h4>{item.name}</h4>
              <p>₹ {item.price}</p>

              <input
                type="number"
                value={item.qty}
                onChange={(e) =>
                  updateQty(item._id, Number(e.target.value))
                }
              />

              <button onClick={() => removeFromCart(item._id)}>
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="cart-footer">
          <h3>Total: ₹ {total}</h3>

          {/* 🔥 FIXED BUTTON */}
          <button
            className="checkout-btn"
            onClick={() => {
              closeCart(); // optional (cart close)
              navigate("/checkout"); // 🔥 main fix
            }}
          >
            Checkout
          </button>
        </div>

      </div>
    </div>
  );
}

export default Cart;