import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Pricing() {
  const navigate = useNavigate();

  const handleSelectPlan = (plan, price) => {
    if (plan === "Free") {
      localStorage.setItem("plan", plan);
      navigate("/builder");
    } else {
      navigate("/payment", { state: { plan, price } });
    }
  };

  const plans = [
    {
      name: "Free",
      price: "₹0",
      features: ["Basic Templates", "Download PDF", "Limited Features"],
      color: "secondary",
    },
    {
      name: "Pro",
      price: "₹199",
      features: ["All Templates", "AI Summary", "No Watermark"],
      color: "primary",
    },
    {
      name: "Premium",
      price: "₹399",
      features: [
        "Everything in Pro",
        "Priority Support",
        "Unlimited Downloads",
      ],
      color: "success",
    },
  ];

  return (
    <div className="container mt-5 text-center">
      <h2 className="fw-bold mb-4">Choose Your Plan 💼</h2>

      <div className="row">
        {plans.map((plan, i) => (
          <div className="col-md-4" key={i}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="card p-4 shadow-lg border-0"
            >
              <h4>{plan.name}</h4>
              <h2 className="my-3">{plan.price}</h2>

              <ul className="list-unstyled">
                {plan.features.map((f, index) => (
                  <li key={index}>✔ {f}</li>
                ))}
              </ul>

              <button
                className={`btn btn-${plan.color} mt-3`}
                onClick={() => handleSelectPlan(plan.name, plan.price)}
              >
                Choose Plan
              </button>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pricing;