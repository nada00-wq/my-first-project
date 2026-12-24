
import React, { useState } from "react";

function ProductList() {
  return (
    <div className="product-list">
      <h2>Our Plants</h2>
      <div>
        <h3>Peace Lily</h3>
        <p>Beautiful indoor plant.</p>
      </div>
      <div>
        <h3>Snake Plant</h3>
        <p>Easy to care for.</p>
      </div>
      <div>
        <h3>Monstera</h3>
        <p>A lovely tropical plant.</p>
      </div>
    </div>
  );
}

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      {!showProductList && (
        <div className="landing-page">
          <h1>Welcome to Paradise Nursery</h1>
          <p>Discover the beauty of nature with us.</p>
          <button onClick={handleGetStartedClick}>
            Get Started
          </button>
        </div>
      )}

      {showProductList && <ProductList />}
    </div>
  );
}

export default App;
