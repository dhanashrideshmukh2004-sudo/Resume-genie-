import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* 🔥 HERO SECTION */}
      <div
        className="d-flex align-items-center text-white"
        style={{
          height: "90vh",
          background:
            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      >
        <div className="container text-center">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            className="display-3 fw-bold"
          >
            Build Resume That Gets You Hired 🚀
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lead mt-3"
          >
            Professional templates, smart editor, instant PDF download
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.1 }}
            className="btn btn-light btn-lg mt-4"
            onClick={() => navigate("/templates")}
          >
            Create My Resume
          </motion.button>
        </div>
      </div>

      {/* ⭐ FEATURES */}
      <div className="container mt-5 text-center">
        <h2 className="fw-bold">Why ResumeGenie?</h2>

        <div className="row mt-4">
          {["Easy Builder", "Modern Templates", "Download PDF"].map(
            (item, i) => (
              <div className="col-md-4" key={i}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="card p-4 shadow-lg border-0"
                >
                  <h5>{item}</h5>
                  <p>Professional resume creation made simple</p>
                </motion.div>
              </div>
            )
          )}
        </div>
      </div>

      {/* 🖼 TEMPLATE PREVIEW */}
      <div className="container mt-5 text-center">
        <h2 className="fw-bold">Choose Your Template</h2>

        <div className="row mt-4">
          {[1, 2, 3].map((t) => (
            <div className="col-md-4" key={t}>
              <motion.div
                whileHover={{ scale: 1.08 }}
                className="card shadow-lg p-3 border-0"
              >
                <img
                  src={`/template${t}.jpg`}
                  alt={`Template ${t}`}
                  style={{
                    width: "100%",
                    height: "150px",
                    objectFit: "contain",
                    borderRadius: "10px",
                    background: "#fff"
                  }}
                />

                <h6 className="mt-2">Template {t}</h6>

                <button
                  className="btn btn-primary mt-2"
                  onClick={() => navigate("/builder")}
                >
                  Use Template
                </button>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* ⚙️ HOW IT WORKS */}
      <div className="container mt-5 text-center">
        <h2 className="fw-bold">How It Works</h2>

        <div className="row mt-4">
          {["Choose Template", "Fill Details", "Download"].map(
            (step, i) => (
              <div className="col-md-4" key={i}>
                <motion.div whileHover={{ scale: 1.05 }} className="p-4">
                  <h4>{i + 1}</h4>
                  <h6>{step}</h6>
                </motion.div>
              </div>
            )
          )}
        </div>
      </div>

      {/* 🔻 FOOTER */}
      <div className="bg-dark text-white text-center p-3 mt-5">
        <p>© ResumeGenie 2026 | Build Smart Resume</p>
      </div>
    </>
  );
}

export default Home;