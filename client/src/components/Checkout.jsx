import { useCart } from "../context/CartContext";
import { useState } from "react";
import "./Checkout.css";

function Checkout() {
  const { cart } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.name) return "Name required";
    if (!form.phone) return "Phone required";
    if (!form.address) return "Address required";
    return null;
  };

  const handleSubmit = async () => {
    const error = validate();
    if (error) {
      alert(error);
      return;
    }

    setLoading(true);

    const orderData = {
      items: cart,
      total,
      customer: form,
      status: "pending",
    };

    await fetch("http://localhost:5000/api/orders/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    });

    setLoading(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div style={{ padding: 30, textAlign: "center" }}>
        <h1>🎉 Order Placed!</h1>
        <p>Cash on Delivery selected</p>
      </div>
    );
  }

  return (
    <div className="checkout-container">

      <div className="checkout-left">
        <h2>Shipping Details</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" onChange={handleChange} />
        <input name="address" placeholder="Address" onChange={handleChange} />
        <input name="city" placeholder="City" onChange={handleChange} />
        <input name="pincode" placeholder="Pincode" onChange={handleChange} />

        <button onClick={handleSubmit}>
          {loading ? "Processing..." : "Place Order (COD)"}
        </button>
      </div>

      <div className="checkout-right">
        <h2>Order Summary</h2>

        {cart.map((item) => (
          <div key={item._id}>
            {item.name} × {item.qty}
          </div>
        ))}

        <h3>Total: ₹ {total}</h3>
      </div>

    </div>
  );
}

export default Checkout;