import "./Navbar.css";
import { useCart } from "../context/CartContext";

function Navbar({ toggleCart, setSearch }) {
  const { cart } = useCart();

  return (
    <div className="navbar">
      <div className="logo">🌿 Herbal Store</div>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search products..."
        className="search"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="menu">
        <span>Home</span>
        <span>Shop</span>
        <span>Contact</span>

        <span onClick={toggleCart} style={{ cursor: "pointer" }}>
          🛒 ({cart.length})
        </span>
      </div>
    </div>
  );
}

export default Navbar;