import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../redux/CartSlice";
import { Plus, Minus, Trash2 } from "lucide-react";

function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty 🌱</h2>
        <p>Explore our plants and bring some greenery home.</p>
      </div>
    );
  }

  return (
    <section className="cart-section">
      <h2>Your Shopping Cart</h2>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>Unit price: ₹{item.price}</p>
                <p>Item total: ₹{item.price * item.quantity}</p>

                <div className="quantity-controls">
                  <button
                    aria-label={`Decrease ${item.name} quantity`}
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                  >
                    <Minus size={16} />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    aria-label={`Increase ${item.name} quantity`}
                    onClick={() => dispatch(increaseQuantity(item.id))}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <button
                className="delete-button"
                aria-label={`Remove ${item.name}`}
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                <Trash2 size={19} />
                Delete
              </button>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h3>Order Summary</h3>
          <p>Products: {items.reduce((sum, item) => sum + item.quantity, 0)}</p>
          <h2>Total: ₹{total}</h2>
          <button
            className="checkout-button"
            onClick={() => alert("Thank you for shopping with Paradise Nursery!")}
          >
            Checkout
          </button>
        </aside>
      </div>
    </section>
  );
}

export default CartItem;