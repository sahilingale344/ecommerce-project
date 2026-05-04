import { useEffect, useState } from "react";
import "./admin.css";
import AdminLogin from "./AdminLogin";

function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [view, setView] = useState("products");

  useEffect(() => {
    setView("products");
  }, []);

  const [form, setForm] = useState({
    name: "",
    category: "",
    form: "",
    price: "",
    description: "",
    image: "",
  });

  const loadProducts = () => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  };

  const loadOrders = () => {
    fetch("http://localhost:5000/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data));
  };

  useEffect(() => {
    if (isLoggedIn) {
      loadProducts();
      loadOrders();
    }
  }, [isLoggedIn]);

  // 🔥 AUTO REFRESH ORDERS (NO UI CHANGE)
  useEffect(() => {
    if (!isLoggedIn) return;

    const interval = setInterval(() => {
      loadOrders();
    }, 5000);

    return () => clearInterval(interval);
  }, [isLoggedIn]);

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const url = editId
      ? `http://localhost:5000/api/products/${editId}`
      : "http://localhost:5000/api/products/add";

    const method = editId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).then(() => {
      setShowForm(false);
      setEditId(null);
      setForm({
        name: "",
        category: "",
        form: "",
        price: "",
        description: "",
        image: "",
      });
      loadProducts();
    });
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE",
    }).then(() => loadProducts());
  };

  const handleEdit = (p) => {
    setForm(p);
    setEditId(p._id);
    setShowForm(true);
  };

  if (!isLoggedIn) {
    return <AdminLogin onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="admin">

      <div className="admin-top">
        <h2>Admin Dashboard</h2>

        <div className="admin-actions">
          <button onClick={() => setView("products")}>Products</button>
          <button onClick={() => setView("orders")}>Orders</button>
          <button onClick={() => setShowForm(true)}>Add Product</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* PRODUCTS */}
      {view === "products" && (
        <div className="admin-grid">
          {products.map((p) => (
            <div className="card" key={p._id}>
              <img src={p.image} alt="" />
              <h3>{p.name}</h3>
              <p>₹ {p.price}</p>

              <div className="card-btns">
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => handleDelete(p._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ORDERS */}
      {view === "orders" && (
        <div className="orders">

          {/* 🔥 EMPTY STATE */}
          {orders.length === 0 && <p>No Orders Yet</p>}

          {orders.map((o) => (
            <div key={o._id} className="order-card">

              <h3>Order ID: {o._id}</h3>

              {/* DATE + TIME */}
              <p><b>Date:</b> {new Date(o.createdAt).toLocaleDateString()}</p>
              <p><b>Time:</b> {new Date(o.createdAt).toLocaleTimeString()}</p>

              <p><b>Name:</b> {o.customer.name}</p>
              <p><b>Phone:</b> {o.customer.phone}</p>

              <h4>Items:</h4>
              {o.items.map((i, idx) => (
                <p key={idx}>{i.name} × {i.qty}</p>
              ))}

              <h3>Total: ₹ {o.total}</h3>

              <p>Status: {o.status}</p>

              <button
                disabled={o.status === "delivered"}
                onClick={() => {
                  fetch(`http://localhost:5000/api/orders/${o._id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ status: "delivered" }),
                  }).then(() => loadOrders());
                }}
              >
                {o.status === "delivered" ? "Delivered" : "Mark as Delivered"}
              </button>

            </div>
          ))}
        </div>
      )}

      {/* FORM */}
      {showForm && (
        <div className="overlay">
          <div className="form">

            <h3>{editId ? "Edit Product" : "Add Product"}</h3>

            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
            <input name="category" value={form.category} onChange={handleChange} placeholder="Category" />
            <input name="form" value={form.form} onChange={handleChange} placeholder="Form" />
            <input name="price" value={form.price} onChange={handleChange} placeholder="Price" />
            <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" />
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />

            <div className="form-btns">
              <button onClick={handleSubmit}>
                {editId ? "Update" : "Add"}
              </button>

              <button onClick={() => {
                setShowForm(false);
                setEditId(null);
              }}>
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Admin;