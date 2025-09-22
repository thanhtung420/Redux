import React, { useContext, useState } from "react";
import { CartContext } from "./CartContext";

const initialProducts = [
  { id: 1, name: "iPhone 15", price: 2000 },
  { id: 2, name: "MacBook Pro", price: 3000 },
  { id: 3, name: "AirPods", price: 200 },
];

export default function ProductList() {
  const { addToCart } = useContext(CartContext);
  const [products, setProducts] = useState(initialProducts);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");


  const handleAddProduct = () => {
    if (!newName || !newPrice) return;
    const newProduct = {
      id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
      name: newName,
      price: Number(newPrice)
    };
    setProducts([...products, newProduct]);
    setNewName("");
    setNewPrice("");
  };

  
  const startEdit = (product) => {
    setEditId(product.id);
    setEditName(product.name);
    setEditPrice(product.price);
  };

  const handleUpdateProduct = () => {
    setProducts(products.map(p => p.id === editId ? { ...p, name: editName, price: Number(editPrice) } : p));
    setEditId(null);
  };

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <div style={{ marginBottom: 16 }}>
        <input
          placeholder="Tên sản phẩm"
          value={newName}
          onChange={e => setNewName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Giá"
          value={newPrice}
          onChange={e => setNewPrice(e.target.value)}
        />
        <button onClick={handleAddProduct}>Thêm sản phẩm</button>
      </div>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {editId === p.id ? (
              <>
                <input value={editName} onChange={e => setEditName(e.target.value)} />
                <input type="number" value={editPrice} onChange={e => setEditPrice(e.target.value)} />
                <button onClick={handleUpdateProduct}>Lưu</button>
                <button onClick={() => setEditId(null)}>Hủy</button>
              </>
            ) : (
              <>
                {p.name} - {p.price}$
                <button onClick={() => addToCart(p)}>Thêm vào giỏ</button>
                <button onClick={() => startEdit(p)}>Sửa</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
