import "./App.css";
//สร้าง import สำหรับ axios และ useState และ useEffect
import axios from "axios";
import { useState, useEffect } from "react";

function App2() {
  //สร้าง state สำหรับ products และ setProducts เพื่อเก็บข้อมูลสินค้า
  const [products, setProducts] = useState([]);

  //สร้าง Request เพื่อเรียกข้อมูลสินค้า

  async function getProducts() {
    const response = await axios.get("http://localhost:4001/products");
    setProducts(response.data.data);
  }

  useEffect(() => {
    getProducts();
  }, []);

  //สร้าง function สำหรับลบสินค้า/ส่ง Request เพื่อลบสินค้า
  //---------functionนี้ กด  x  แล้วลบ หมดเลยออกจากหน้า --------------------------------------------------//
  async function deleteProduct(id) {
    const confirmDelete = window.confirm("ต้องการลบสินค้านี้ใช่ไหม?");

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`http://localhost:4001/products/${id}`);
      getProducts();
    } catch (error) {
      console.log("เกิด error ตอนลบสินค้า:", error);
    }
  }

  //---------functionนี้ กด  x  แล้วลบสินค้าในหน้าเว็บได้แต่ refresh แล้วข้อมูลไม่กลับมา --------------------------------------------------//
  //   async function deleteProduct(id) {
  //     await axios.delete(`http://localhost:4001/products/${id}`);
  //     getProducts();
  //   }

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {products.map((product) => (
          <div className="product" key={product.id}>
            <div className="product-preview">
              <img
                src={product.image}
                alt={product.name}
                width="350"
                height="350"
              />
            </div>
            <div className="product-detail">
              {/* แสดงข้อมูลสินค้า */}
              <h1>Product name: {product.name}</h1>
              <h2>Product price: {product.price} Baht</h2>
              <p>Product description: {product.description}</p>
            </div>

            <button
              className="delete-button"
              onClick={() => deleteProduct(product.id)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App2;
