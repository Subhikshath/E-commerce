import React from "react";
import "./Shop.css"; // custom CSS for this page
import { FaStar, FaShoppingCart, FaLongArrowAltRight } from "react-icons/fa";

// Reusable Product component
const Product = ({ img, title, price, brand }) => {
  return (
    <div className="pro">
      <img src={img} alt={title} />
      <div className="des">
        <span>{brand}</span>
        <h5>{title}</h5>
        <div className="star">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} />
          ))}
        </div>
        <h4>{price}</h4>
      </div>
      <a href="#">
        <FaShoppingCart className="cart" />
      </a>
    </div>
  );
};

export default function Shop() {
  const products = [
    { img: "images/products/f1.jpg", title: "Astronaut Graphic T-Shirt", price: "$78", brand: "Adidas" },
    { img: "images/products/f2.jpg", title: "Classic White Hoodie", price: "$65", brand: "Nike" },
    { img: "images/products/f3.jpg", title: "Summer Casual Shirt", price: "$55", brand: "Levi's" },
    { img: "images/products/f4.jpg", title: "Denim Jacket", price: "$120", brand: "Levi's" },
    { img: "images/products/f5.jpg", title: "Black Sports Shoes", price: "$95", brand: "Puma" },
    { img: "images/products/f6.jpg", title: "Blue Running Sneakers", price: "$110", brand: "Adidas" },
    { img: "images/products/f7.jpg", title: "Slim Fit Jeans", price: "$70", brand: "Lee" },
    { img: "images/products/f8.jpg", title: "Casual Polo Shirt", price: "$40", brand: "Tommy Hilfiger" },
    { img: "images/products/n1.jpg", title: "Smart Watch Series 5", price: "$199", brand: "Apple" },
    { img: "images/products/n2.jpg", title: "Wireless Headphones", price: "$150", brand: "Sony" },
    { img: "images/products/n3.jpg", title: "Leather Backpack", price: "$85", brand: "Fossil" },
    { img: "images/products/n4.jpg", title: "Classic Sunglasses", price: "$60", brand: "Ray-Ban" },
  ];

  return (
    <div>
      {/* Header */}
      <section id="header">
        <a href="/">
          <img src="images/logo.png" alt="Logo" className="logo" />
        </a>
        <div className="header-list">
          <div className="header-list-nav">
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/shop" className="active">Shop</a></li>
              <li><a href="#">About</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Page Header */}
      <section id="page-header" className="about-header">
        <h2>#stayhome, Purchase at Online</h2>
        <p>Save more with coupons & up to 70% off!</p>
      </section>

      {/* Products */}
      <section id="product1" className="section-p1">
        <div className="pro-container">
          {products.map((product, index) => (
            <Product key={index} {...product} />
          ))}
        </div>
      </section>

      {/* Pagination */}
      <section id="pagination" className="section-p1">
        <a href="#">1</a>
        <a href="#">2</a>
        <a href="#"><FaLongArrowAltRight /></a>
      </section>

      {/* Banners */}
      <section id="shop-banners" className="section-p1">
        <div className="banner-container">
          <div className="banner-box">
            <img src="images/banner/b10.jpg" alt="Special Offer" />
            <div className="banner-content">
              <h3>Special Offers</h3>
              <p>Up to 50% Off on Selected Items</p>
            </div>
          </div>
          <div className="banner-box">
            <img src="images/banner/b16.jpg" alt="New Collection" />
            <div className="banner-content">
              <h3>New Collection</h3>
              <p>Latest Fashion Trends 2025</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="section-p1">
        <div className="newsletter-text">
          <h3>Sign Up For Newsletter</h3>
          <h5>
            Get E-mail updates about our latest shop and <span>special offers</span>
          </h5>
        </div>
        <div className="form">
          <input type="text" placeholder="Your email address" />
          <button className="normal">Sign Up</button>
        </div>
      </section>
    </div>
  );
}
