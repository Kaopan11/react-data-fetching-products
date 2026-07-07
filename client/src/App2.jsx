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
    console.log(response);
    setProducts(response.data.data);
  }
  async function deleteProduct(productId) {
    await axios.delete(`http://localhost:4001/products/${productId}`);
    getProducts();
  }

  useEffect(() => {
    getProducts();
  }, []);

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
