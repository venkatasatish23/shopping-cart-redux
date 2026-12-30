
import React from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../redux/actions/cartActions";

function Cart() {
  const cartItems = useSelector((state) => state.cartItems);

  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.id}>
            <h3>{item.name}</h3>

            <p>Price: ₹{item.price}</p>

            <p>Quantity: {item.quantity}</p>

            <button className="btn btn-quantity" onClick={() => dispatch(decreaseQuantity(item.id))}>
              -
            </button>

            <button className="btn btn-quantity" onClick={() => dispatch(increaseQuantity(item.id))}>
              +
            </button>

            <button className="btn btn-danger" onClick={() => dispatch(removeFromCart(item.id))}>
              Remove
            </button>
          </div>
        ))
      )}

      <h3>Total Price: ₹{totalPrice}</h3>

      {cartItems.length > 0 && (
        <button  className="btn btn-clear" onClick={() => dispatch(clearCart())}>
          Clear Cart
        </button>
      )}
    </div>
  );
}

export default Cart;
