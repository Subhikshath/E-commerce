import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import api from "../lib/api";

function Navbar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [show, setShow] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onClick = (e) => {
      if (!containerRef.current?.contains(e.target)) setShow(false);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const t = setTimeout(async () => {
      if (!query) { setResults([]); return; }
      try {
        const { data } = await api.get(`/products`, { params: { q: query } });
        setResults(data);
        setShow(true);
      } catch {
        setResults([]);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  return (
    <header>
      <div id="header" ref={containerRef}>
        <div className="header-logo">
          <Link to="/">
            <img src="/images/ecom-logo.svg" alt="E-Commerce" />
          </Link>
        </div>

        <div className="header-list">
          <nav className="header-list-nav">
            <ul>
              <li><NavLink to="/home" className={({isActive})=> isActive? 'active' : ''}>Home</NavLink></li>
              <li><NavLink to="/shop" className={({isActive})=> isActive? 'active' : ''}>Shop</NavLink></li>
              <li><NavLink to="/about" className={({isActive})=> isActive? 'active' : ''}>About</NavLink></li>
              <li><NavLink to="/contact" className={({isActive})=> isActive? 'active' : ''}>Contact Us</NavLink></li>
              <li><NavLink to="/wishlist" className={({isActive})=> isActive? 'active' : ''}>Wishlist</NavLink></li>
              <li><NavLink to="/cart" className={({isActive})=> isActive? 'active' : ''}>Cart</NavLink></li>
              <li><NavLink to="/settings" className={({isActive})=> isActive? 'active' : ''}>Settings</NavLink></li>
            </ul>
          </nav>
          <div className="header-list-icon" style={{ position: "relative" }}>
            <input
              value={query}
              onChange={(e)=>setQuery(e.target.value)}
              placeholder="Search products..."
              style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
              onFocus={()=> query && setShow(true)}
            />
            {show && results.length > 0 && (
              <div style={{ position: "absolute", top: 40, right: 0, background: "white", border: "1px solid #ddd", borderRadius: 6, width: 320, zIndex: 1000 }}>
                {results.slice(0,6).map(p => (
                  <div key={p.id} style={{ padding: 8, display: "flex", cursor: "pointer" }} onClick={() => { setShow(false); setQuery(""); navigate(`/shop`); }}>
                    <img src={p.imageUrl || "/images/products/n1.jpg"} alt={p.name} style={{ width: 36, height: 36, borderRadius: 4, objectFit: "cover", marginRight: 8 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</div>
                      <div style={{ color: "#666", fontSize: 12 }}>{p.category}</div>
                    </div>
                    <div style={{ color: "#088178", fontWeight: 700 }}>${(p.price||0).toFixed(2)}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
