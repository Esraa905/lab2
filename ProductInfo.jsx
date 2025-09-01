import React from "react";

function ProductInfo({ product, onDelete }) {
  return (
    <li>
      {product.name} - {product.price} EGP
      <button
        style={{ marginLeft: "10px" }}
        onClick={() => onDelete(product.id)}
      >
        Delete
      </button>
    </li>
  );
}

export default ProductInfo;

