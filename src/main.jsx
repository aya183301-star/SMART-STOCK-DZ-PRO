import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  const [page, setPage] = useState("dashboard");
  const [products, setProducts] = useState(() =>
    JSON.parse(localStorage.getItem("products") || "[]")
  );
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  function addProduct() {
    if (!name || !price || !stock) return;
    setProducts([...products, {
      id: Date.now(),
      name,
      price: Number(price),
      stock: Number(stock)
    }]);
    setName("");
    setPrice("");
    setStock("");
  }

  const menu = [
    ["dashboard", "الرئيسية"],
    ["products", "المنتجات والمخزون"],
    ["pos", "نظام الكاشير"],
    ["sales", "المبيعات"],
    ["reports", "التقارير"],
    ["suppliers", "الموردون"],
    ["customers", "الزبائن"],
    ["finance", "المالية"],
    ["delivery", "التوصيل"],
    ["marketing", "التسويق"],
    ["employees", "الموظفون"],
    ["settings", "الإعدادات"]
  ];

  return (
    <div className="app" dir="rtl">
      <aside>
        <h2>SMART STOCK</h2>
        <small>DZ PRO</small>
        {menu.map(([id, label]) => (
          <button
            className={page === id ? "active" : ""}
            onClick={() => setPage(id)}
            key={id}
          >
            {label}
          </button>
        ))}
      </aside>

      <main>
        <header>
          <h1>SMART STOCK DZ PRO</h1>
          <span>نظام الإدارة التجارية الذكي</span>
        </header>

        {page === "dashboard" && (
          <>
            <h2>لوحة التحكم</h2>
            <div className="cards">
              <article><h3>المنتجات</h3><strong>{products.length}</strong></article>
              <article><h3>قيمة المخزون</h3><strong>
                {products.reduce((s,p) => s + p.price*p.stock, 0)} دج
              </strong></article>
              <article><h3>تنبيهات المخزون</h3><strong>
                {products.filter(p => p.stock <= 5).length}
              </strong></article>
            </div>
          </>
        )}

        {page === "products" && (
          <>
            <h2>إدارة المنتجات والمخزون</h2>
            <div className="panel">
              <input placeholder="اسم المنتج" value={name}
                onChange={e => setName(e.target.value)} />
              <input placeholder="سعر البيع بالدينار" type="number"
                value={price} onChange={e => setPrice(e.target.value)} />
              <input placeholder="الكمية" type="number"
                value={stock} onChange={e => setStock(e.target.value)} />
              <button className="primary" onClick={addProduct}>إضافة المنتج</button>
            </div>
            <div className="panel">
              {products.map(p => (
                <div className="product" key={p.id}>
                  <b>{p.name}</b>
                  <span>{p.price} دج</span>
                  <span>الكمية: {p.stock}</span>
                  <button onClick={() => setProducts(products.filter(x => x.id !== p.id))}>
                    حذف
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {page !== "dashboard" && page !== "products" && (
          <div className="panel">
            <h2>{menu.find(x => x[0] === page)?.[1]}</h2>
            <p>قسم المنصة جاهز لإضافة وظائفه وربطه بقاعدة البيانات.</p>
          </div>
        )}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
