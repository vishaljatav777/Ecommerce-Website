import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";

function Checkout() {
  const { cartItems, totalPrice, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handlePayment = async () => {
    try {
      // ❌ Prevent checkout if not logged in
      if (!user) {
        alert("Please login to continue");
        navigate("/login");
        return;
      }

      // ❌ Prevent empty cart payment
      if (cartItems.length === 0) {
        alert("Cart is empty");
        return;
      }

      // 1️⃣ Create Order from backend
      const { data } = await API.post("/payment/create-order", {
        amount: totalPrice * 100, // convert ₹ to paisa
      });

      // 2️⃣ Razorpay Options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: data.amount,
        currency: "INR",
        name: "My Store",
        description: "Order Payment",
        order_id: data.id,

        handler: async function (response) {
          try {
            // 3️⃣ Verify Payment + Save Order
            const verify = await API.post(
              "/payment/verify-payment",
              {
                ...response,
                amount: totalPrice,
                items: cartItems,
                userId: user.id,
              }
            );

            if (verify.data.success) {
              clearCart();                 // ✅ Clear cart
              navigate("/success");        // ✅ Redirect to success page
            } else {
              alert("Payment Verification Failed ❌");
            }

          } catch (error) {
            console.log(error);
            alert("Verification Error");
          }
        },

        prefill: {
          name: user.name,
          email: user.email,
        },

        theme: {
          color: "#3399cc",
        },
      };

      // 4️⃣ Open Razorpay
      const razor = new window.Razorpay(options);
      razor.open();

    } catch (error) {
      console.log(error);
      alert("Payment Failed");
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Checkout</h2>

      <h3>Total Amount: ₹{totalPrice}</h3>

      <button
        onClick={handlePayment}
        disabled={totalPrice === 0}
        style={{
          padding: "12px 25px",
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer",
          marginTop: "20px",
        }}
      >
        Pay Now
      </button>
    </div>
  );
}

export default Checkout;