
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/actions/cartActions";
import products from "../data/products";

function ProductList() {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <div>
      <h2>Available Products</h2>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>

          <button className="btn btn-primary" onClick={() => handleAddToCart(product)}>
             + Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
