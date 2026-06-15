import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "../style.css";

function Templates() {
  const navigate = useNavigate();

  return (
    <div className="templates">
      <h2>Resume Templates</h2>

      {/* 🔥 Container animation */}
      <motion.div
        className="template-container"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
      >
        {/* Template 1 */}
        <motion.div
          className="template-card"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0 },
          }}
          whileHover={{ scale: 1.05 }}
        >
          <img src="/template1.jpg" alt="Template 1" />
          <h3>Modern Resume</h3>
          <button onClick={() => navigate("/builder")}>
            Use Template
          </button>
        </motion.div>

        {/* Template 2 */}
        <motion.div
          className="template-card"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0 },
          }}
          whileHover={{ scale: 1.05 }}
        >
          <img src="/template2.jpg" alt="Template 2" />
          <h3>Professional Resume</h3>
          <button onClick={() => navigate("/builder")}>
            Use Template
          </button>
        </motion.div>

        {/* Template 3 */}
        <motion.div
          className="template-card"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0 },
          }}
          whileHover={{ scale: 1.05 }}
        >
          <img src="/template3.jpg" alt="Template 3" />
          <h3>Creative Resume</h3>
          <button onClick={() => navigate("/builder")}>
            Use Template
          </button>
        </motion.div>

        {/* Template 4 */}
        <motion.div
          className="template-card"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0 },
          }}
          whileHover={{ scale: 1.05 }}
        >
          <img src="/template4.jpg" alt="Template 4" />
          <h3>Modern Resume</h3>
          <button onClick={() => navigate("/builder")}>
            Use Template
          </button>
        </motion.div>
      </motion.div>

      
    </div>
  );
}

export default Templates;