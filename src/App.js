import React from 'react';
import './App.css';

function App() {
  return (
    <div className="container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="menu-icon">☰</div>
          <ul className="nav-links">
            <li>Sofas</li>
            <li>Chairs</li>
            <li>Beds</li>
          </ul>
        </div>
        <div className="logo-section">
          <div className="logo-icon"></div>
          <span className="logo-text">Furniture</span>
        </div>
        <div className="nav-right">
          <span className="icon">👤</span>
          <span className="icon">♡</span>
          <div className="cart-icon">
            <span>👜</span>
            <span className="badge">2</span>
          </div>
        </div>
      </nav>

      {/* Main Product Section */}
      <main className="product-grid">
        {/* Left: Images */}
        <section className="image-gallery">
          <div className="main-image-container">
            <img src="https://picsum.photos/600/400?furniture=5" alt="Ilana Sofa" className="main-image" />
          </div>
          <div className="thumbnails">
            <div className="thumb active"><img src="https://picsum.photos/100/100?furniture=1" alt="sofa-1" /></div>
            <div className="thumb"><img src="https://picsum.photos/100/100?furniture=2" alt="sofa-2" /></div>
            <div className="thumb"><img src="https://picsum.photos/100/100?furniture=3" alt="sofa-3" /></div>
            <div className="thumb"><img src="https://picsum.photos/100/100?furniture=4" alt="sofa-4" /></div>
          </div>
        </section>

        {/* Right: Details */}
        <section className="product-details">
          <div className="header-row">
            <h1>Ilana</h1>
            <button className="wishlist-btn">♡</button>
          </div>
          <p className="description">
            A sectional sofa or an L shaped sofa can make a great addition to your living room based on your needs.
          </p>
          <div className="price">$ 430.99</div>
          <div className="rating">
            <span className="stars">★★★★★</span>
            <span className="review-count">441 reviews</span>
          </div>

          <div className="color-selection">
            <label>Colour</label>
            <div className="color-options">
              <span className="dot orange"></span>
              <span className="dot grey"></span>
              <span className="dot blue"></span>
              <span className="dot olive active"></span>
              <span className="dot navy"></span>
            </div>
          </div>

          <div className="actions">
            <button className="btn-secondary">Buy Now</button>
            <button className="btn-primary">Add to basket</button>
          </div>

          <div className="shipping-info">
            <div className="info-item">
              <div>
                <p className="light-text">Dispatched in 5 - 7 weeks</p>
                <p className="link-text">Why the longer lead time?</p>
              </div>
              <span>›</span>
            </div>
            <div className="info-item">
              <p>Home Delivery - $ 10</p>
              <span>›</span>
            </div>
          </div>
        </section>
      </main>

      {/* Search Button */}
      <div className="floating-search">
        <span>🔍</span>
      </div>
    </div>
  );
}

export default App;