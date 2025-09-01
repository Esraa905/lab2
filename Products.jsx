import React, { useState } from "react";
import ProductInfo from "../ProductInfo/ProductInfo";

function Products() {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 15000 },
    { id: 2, name: "Phone", price: 8000 },
    { id: 3, name: "Headphones", price: 1200 }
  ]);

  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return (
    <div>
      {products.map((product) => (
        <ProductInfo
          key={product.id}
          product={product}
          onDelete={deleteProduct}
        />
      ))}
    </div>
  );
}

export default Products;
