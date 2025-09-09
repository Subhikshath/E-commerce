import { useEffect, useState } from "react";
import api from "../lib/api";

function Cart() {
  const [items, setItems] = useState([]);
  const user = JSON.parse(localStorage.getItem("auth_user") || "{}");

  const load = async () => {
    if (!user?.id) return;
    const { data } = await api.get("/cart", { params: { userId: user.id } });
    setItems(data);
  };

  useEffect(() => { load(); }, []);

  const removeItem = async (id) => { await api.delete(`/cart/${id}`); await load(); };

  const total = items.reduce((s, it) => s + (it.quantity || 1) * 1, 0);

  return (
    <section className="section-p1">
      <h2>Your Cart</h2>
      {items.map((c) => (
        <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: 8, borderBottom: "1px solid #eee" }}>
          <div>Product #{c.productId}</div>
          <div>Qty: {c.quantity}</div>
          <button className="normal" onClick={() => removeItem(c.id)}>Remove</button>
        </div>
      ))}
      {items.length === 0 && <p>Your cart is empty.</p>}
      <h3>Total items: {total}</h3>
    </section>
  );
}

export default Cart;


