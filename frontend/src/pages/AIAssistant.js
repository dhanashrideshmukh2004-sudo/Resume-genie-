import { useState } from "react";
import { generateSummary } from "../services/aiService";

function AIAssistant() {
  const [skills, setSkills] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = () => {
    if (!skills) {
      alert("Please enter skills");
      return;
    }

    const formData = {
      personalInfo: { name: "Candidate" },
      skills: skills.split(","),
    };

    const summary = generateSummary(formData);
    setResult(summary);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>AI Resume Assistant 🤖</h2>

      <input
        type="text"
        placeholder="Enter skills (React, JS, HTML)"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        style={{
          width: "300px",
          padding: "10px",
          marginTop: "10px"
        }}
      />

      <br /><br />

      <button
        onClick={handleGenerate}
        style={{
          padding: "10px 15px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "5px"
        }}
      >
        Generate Summary
      </button>

      {result && (
        <p style={{ marginTop: "20px", lineHeight: "1.6" }}>
          {result}
        </p>
      )}
    </div>
  );
}

export default AIAssistant;