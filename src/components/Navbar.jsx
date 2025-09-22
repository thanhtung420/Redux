import React from "react";

function Navbar({ cartCount }) {
  return (
    <nav style={{ background: "#64a5d3ff", padding: "10px",  }}>
      <h3>🛍️ My Shop</h3>
      <p>Giỏ hàng: {cartCount} sản phẩm</p>
    </nav>
  );
}

export default Navbar;
