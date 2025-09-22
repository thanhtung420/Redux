import React from "react";

export default function CartItem({ item, onRemove }) {
  return (
    <div style={{ marginBottom: 8 }}>
      {item.name} - {item.price}$ x {item.quantity || 1}
      <button type="button" onClick={() => onRemove(item.id)} style={{ marginLeft: 8 }}>
         Xóa
      </button>
    </div>
  );
}
