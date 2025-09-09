import { useEffect, useState } from "react";
import api from "../lib/api";

function Wishlist() {
  const [items, setItems] = useState([]);
  const [products, setProducts] = useState({});
  const user = JSON.parse(localStorage.getItem("auth_user") || "{}");

  const load = async () => {
    if (!user?.id) return;
    const { data } = await api.get("/wishlist", { params: { userId: user.id } });
    setItems(data);
    // fetch product details for each wishlist item
    const uniqueIds = [...new Set(data.map(d => d.productId))];
    const list = await Promise.all(uniqueIds.map(async (pid) => {
      const { data: all } = await api.get('/products');
      return all.find(p => p.id === pid);
    }));
    const map = {};
    list.filter(Boolean).forEach(p => { map[p.id] = p; });
    setProducts(map);
  };

  useEffect(() => { load(); }, []);

  const removeItem = async (id) => { await api.delete(`/wishlist/${id}`); await load(); };

  return (
    <section className="section-p1">
      <h2>Your Wishlist</h2>
      {items.map((w) => {
        const p = products[w.productId];
        return (
          <div key={w.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: 8, borderBottom: "1px solid #eee" }}>
            <img src={p?.imageUrl || '/images/products/n1.jpg'} alt={p?.name || w.productId} style={{ width: 64, height: 64, borderRadius: 8, objectFit: 'cover' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{p?.name || `Product #${w.productId}`}</div>
              <div style={{ color: '#666' }}>{p?.category}</div>
            </div>
            <button className="normal" onClick={() => removeItem(w.id)}>Remove</button>
          </div>
        );
      })}
      {items.length === 0 && <p>No items in wishlist.</p>}
    </section>
  );
}

export default Wishlist;


