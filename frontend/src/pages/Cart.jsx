import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalPrice
  } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Cart Items</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item._id} style={{ marginBottom: "20px" }}>
              <h4>{item.name}</h4>
              <p>Price: ₹{item.price}</p>

              <button onClick={() => decreaseQty(item._id)}>-</button>
              <span style={{ margin: "0 10px" }}>
                {item.quantity}
              </span>
              <button onClick={() => increaseQty(item._id)}>+</button>

              <button
                onClick={() => removeFromCart(item._id)}
                style={{ marginLeft: "20px" }}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total: ₹{totalPrice}</h3>
        </>
      )}
    </div>
  );
}

export default Cart;