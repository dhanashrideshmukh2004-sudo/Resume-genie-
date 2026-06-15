import { useLocation, useNavigate } from "react-router-dom";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const { plan, price } = location.state || {};

  if (!plan) {
    return (
      <div className="container text-center mt-5">
        <h3>No plan selected ❌</h3>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/pricing")}
        >
          Go to Pricing
        </button>
      </div>
    );
  }

  const handlePayment = async () => {
    try {
      // 🔥 Call backend to create order
      const res = await fetch(
        "http://localhost:5000/api/payment/create-order",
        {
          method: "POST",
        }
      );

      const data = await res.json();

      // 🔥 Razorpay options
      const options = {
        key: "YOUR_KEY_ID", // ⚠️ replace with your real key
        amount: data.amount,
        currency: "INR",
        name: "ResumeGenie",
        description: `${plan} Plan`,
        order_id: data.id, // ✅ IMPORTANT

        handler: function (response) {
          alert("Payment successful 🎉");

          // Save user plan
          localStorage.setItem("plan", plan);

          // Redirect after payment
          navigate("/builder");
        },

        theme: {
          color: "#0f172a",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error(error);
      alert("Payment failed ❌");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ height: "80vh" }}
    >
      <div
        className="card p-5 shadow-lg text-center"
        style={{ width: "400px", borderRadius: "15px" }}
      >
        <h2 className="mb-3">Payment 💳</h2>

        <h5 className="text-muted">Selected Plan</h5>
        <h4 className="fw-bold">{plan}</h4>

        <h5 className="text-muted mt-3">Amount</h5>
        <h3 className="text-success">{price}</h3>

        <button
          className="btn btn-success mt-4 w-100"
          onClick={handlePayment}
        >
          Pay Now
        </button>

        <button
          className="btn btn-outline-secondary mt-2 w-100"
          onClick={() => navigate("/pricing")}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Payment;