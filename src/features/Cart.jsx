import React, { useContext, useState } from "react";
import { CartContext } from "./CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart, updateCartItem, deleteCartItem } = useContext(CartContext);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const startEdit = (item) => {
    setEditId(item.id);
    setEditName(item.name);
    setEditPrice(item.price);
  };

  const handleUpdate = () => {
    updateCartItem(editId, { name: editName, price: Number(editPrice) });
    setEditId(null);
  };

  return (
    <div>
      <h2>Giỏ hàng</h2>
      {cartItems.length === 0 ? (
        <p>Chưa có sản phẩm nào</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id}>
                {editId === item.id ? (
                  <>
                    <input value={editName} onChange={e => setEditName(e.target.value)} />
                    <input type="number" value={editPrice} onChange={e => setEditPrice(e.target.value)} />
                    <button onClick={handleUpdate}>Lưu</button>
                    <button onClick={() => setEditId(null)}>Hủy</button>
                  </>
                ) : (
                  <>
                    {item.name} - {item.price}$ x {item.quantity}
                    <button onClick={() => removeFromCart(item.id)}>Giảm số lượng</button>
                    <button onClick={() => startEdit(item)}>Sửa</button>
                    <button onClick={() => deleteCartItem(item.id)}>Xóa sản phẩm</button>
                  </>
                )}
              </li>
            ))}
          </ul>
          <button onClick={clearCart}>🗑 Xóa tất cả</button>
        </>
      )}
    </div>
  );
}
