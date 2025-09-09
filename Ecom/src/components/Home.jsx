import { useEffect, useState } from 'react'
import api from '../lib/api'

function Home() {
  const [products, setProducts] = useState([])
  useEffect(() => {
    api.get('/products').then(({ data }) => setProducts(data)).catch(()=>setProducts([]))
  }, [])
  return (
    <>
      <section id="hero" style={{ paddingBottom: "19%" }}>
        <h4 style={{ color: "green" }}>Trade-in-offer</h4>
        <h2>Super value deals</h2>
        <h1>On all products</h1>
      </section>

      <section id="features" className="section-p1">
        <div className="f-box">
          <img src="/images/features/f1.png" alt="free shipping" />
          <h6>Free shipping</h6>
        </div>

        <div className="f-box">
          <img src="/images/features/f2.png" alt="online order" />
          <h6>online order</h6>
        </div>

        <div className="f-box">
          <img src="/images/features/f3.png" alt="save money" />
          <h6>save money</h6>
        </div>

        <div className="f-box">
          <img src="/images/features/f4.png" alt="promotions" />
          <h6>promotions</h6>
        </div>

        <div className="f-box">
          <img src="/images/features/f5.png" alt="happy sell" />
          <h6>happy sell</h6>
        </div>

        <div className="f-box">
          <img src="/images/features/f6.png" alt="24/7 support" />
          <h6>24/7 support</h6>
        </div>
      </section>

      <section className="product-section section-p1">
        <h1>Featured Products</h1>
        <p>Browse our latest items</p>
        <div className="pro-collection">
          {products.map((p) => (
            <div className="product-cart" key={p.id}>
              <img src={p.imageUrl || '/images/products/n1.jpg'} alt={p.name} />
              <span>{p.category}</span>
              <h4>{p.name}</h4>
              <div className="stars">
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
              </div>
              <h4 className="price">${(p.price||0).toFixed(2)}</h4>
              <a onClick={async()=>{ const user = JSON.parse(localStorage.getItem('auth_user')||'{}'); if(!user?.id){ alert('Login first'); return;} await api.post('/wishlist', { userId: user.id, productId: p.id }); alert('Added to wishlist'); }} style={{ cursor:'pointer' }}><i className="fa-solid fa-heart buy-icon" /></a>
            </div>
          ))}
        </div>
      </section>

      <section id="off-banner" className="section-m1">
        <h4>Repaire Services</h4>
        <h2>Up to 70% Off - All t-Shirts & Accessories</h2>
        <button className="normal">Explore More</button>
      </section>

      <section className="product-section section-p1">
        <h1>New Arrivals</h1>
        <p>Summer Collection New Morden Design</p>
        <div className="pro-collection">
          {["n1","n2","n3","n4","n5","n6","n7","n8"].map((img, idx) => (
            <div className="product-cart" key={idx}>
              <img src={`/images/products/${img}.jpg`} alt="product image" />
              <span>adidas</span>
              <h4>Cartoon Astronaut T-Shirts</h4>
              <div className="stars">
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
              </div>
              <h4 className="price">$78</h4>
              <a href="#"><i className="fa-solid fa-cart-shopping buy-icon" /></a>
            </div>
          ))}
        </div>
      </section>

      <section id="banners" className="section-p1">
        <div className="big-banners">
          <div className="big-banners-1">
            <h4 style={{ color: "green" }}>crazy deals</h4>
            <h2 style={{ color: "green" }}>buy 1 get 1 free</h2>
            <span style={{ color: "green" }}>The best classic dress is on sale at coro</span>
            <button className="banner-btn">Learn More</button>
          </div>

          <div className="big-banners-2">
            <h4>spring/summer</h4>
            <h2>upcomming season</h2>
            <span>The best classic dress is on sale at cara</span>
            <button className="banner-btn">Collection</button>
          </div>
        </div>

        <div className="small-banners">
          <div className="small-banners-1" style={{ paddingBottom: "12%" }}>
            <h2 style={{ color: "rgb(57, 95, 57)" }}>LAPTOPS</h2>
            <h5 style={{ fontSize: "large", color: "white" }}>Exclusive Collection 50% Off</h5>
          </div>

          <div className="small-banners-2" style={{ paddingBottom: "12%" }}>
            <h2>NEW FOOTWEAR COLLECTION</h2>
            <h5 style={{ fontSize: "large", color: "white" }}>Spring/Summer 2022</h5>
          </div>

          <div className="small-banners-3" style={{ paddingBottom: "10%" }}>
            <h2 style={{ paddingLeft: "10%" }}>SOCCERS CLEATS</h2>
            <h5 style={{ color: "orangered", fontSize: "large", paddingLeft: "11%" }} />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
