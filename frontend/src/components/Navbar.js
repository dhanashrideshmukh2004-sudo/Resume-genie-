import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        background: "#0f172a",
        padding: "12px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* 🔥 Logo */}
      <motion.h2
        whileHover={{ scale: 1.1 }}
        style={{ color: "#fff", margin: 0, cursor: "pointer" }}
      >
        ResumeGenie ✨
      </motion.h2>

      {/* 🔗 Links */}
      <div style={{ display: "flex", gap: "20px" }}>
        <motion.div whileHover={{ scale: 1.1 }}>
          <Link to="/" style={linkStyle}>
            Home
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.1 }}>
          <Link to="/templates" style={linkStyle}>
            Templates
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.1 }}>
          <Link to="/builder" style={linkStyle}>
            Builder
          </Link>
        </motion.div>

        {/* 🔥 NEW PRICING */}
        <motion.div whileHover={{ scale: 1.1 }}>
          <Link to="/pricing" style={linkStyle}>
            Pricing 💰
          </Link>
        </motion.div>

        {/* 🤖 AI */}
        <motion.div whileHover={{ scale: 1.1 }}>
          <Link to="/ai" style={linkStyle}>
            AI Assistant 🤖
          </Link>
        </motion.div>
      </div>
    </motion.nav>
  );
}

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontSize: "16px",
  fontWeight: "500",
};

export default Navbar;