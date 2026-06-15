import { useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import Form from "../components/Form";
import List from "../components/List";
import { getData, addData, deleteData, updateData } from "../services/api";
import { generateSummary } from "../services/aiService";

function Builder() {
  const location = useLocation();
  const selectedTemplate = location.state?.template || 1;

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const [formData, setFormData] = useState({
    personalInfo: {
      name: "",
      email: "",
    },
    skills: [],
    education: "",
    experience: "",
    summary: "",
  });

  const componentRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: "Resume",
  });

  const handleGenerateSummary = () => {
    const summary = generateSummary(formData);

    setFormData({
      ...formData,
      summary: summary,
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getData();
      setData(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (item) => {
    await addData(item);
    fetchData();
  };

  const handleUpdate = async (id, updatedData) => {
    await updateData(id, updatedData);
    setSelectedItem(null);
    fetchData();
  };

  const handleDelete = async (id) => {
    await deleteData(id);
    fetchData();
  };

  return (
    <div style={{ background: "#f3f4f6", minHeight: "100vh", padding: "20px" }}>
      <h1 className="text-center mb-4">Resume Builder</h1>

      <Form
        addData={handleAdd}
        selectedItem={selectedItem}
        updateData={handleUpdate}
        formData={formData}
        setFormData={setFormData}
      />

      {/* ✅ AI BUTTON OUTSIDE RESUME */}
      {/* <div className="text-center mb-3">
        <button
          onClick={handleGenerateSummary}
          className="btn btn-primary"
        >
          Generate AI Summary 🤖
        </button>
      </div> */}

      <h3 className="mt-4 text-center">
        Preview (Template {selectedTemplate})
      </h3>

      {/* RESUME */}
      <div
        ref={componentRef}
        id="resume"
        style={{
          width: "794px",
          minHeight: "1123px",
          margin: "auto",
          background: "#fff",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            textAlign: "center",
            padding: "20px",
            borderBottom: "2px solid #000",
          }}
        >
          <h1 style={{ margin: 0 }}>
            {formData.personalInfo.name || "Your Name"}
          </h1>
          <p style={{ color: "gray", margin: "5px 0" }}>
            {formData.personalInfo.email || "your@email.com"}
          </p>
        </div>

        {/* BODY */}
        <div style={{ padding: "30px" }}>
          <h3 style={{ borderBottom: "2px solid #000" }}>
            Professional Summary
          </h3>
          <p style={{ marginTop: "10px", lineHeight: "1.6" }}>
            {formData.summary || "Add your summary here"}
          </p>

          <h3 style={{ borderBottom: "2px solid #000", marginTop: "20px" }}>
            Experience
          </h3>
          <p style={{ marginTop: "10px", lineHeight: "1.6" }}>
            {formData.experience || "Add your experience here"}
          </p>

          <h3 style={{ borderBottom: "2px solid #000", marginTop: "20px" }}>
            Education
          </h3>
          <p style={{ marginTop: "10px", lineHeight: "1.6" }}>
            {formData.education || "Add your education here"}
          </p>

          <h3 style={{ borderBottom: "2px solid #000", marginTop: "20px" }}>
            Skills
          </h3>

          <div style={{ marginTop: "10px" }}>
            {(formData.skills || []).map((skill, index) => (
              <span
                key={index}
                style={{
                  display: "inline-block",
                  padding: "5px 10px",
                  margin: "5px",
                  background: "#e5e7eb",
                  borderRadius: "5px",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* DOWNLOAD */}
      <div className="text-center mt-3">
        <button onClick={handlePrint} className="btn btn-success">
          Download Resume
        </button>
      </div>

      {/* LIST */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <List
          data={data}
          deleteData={handleDelete}
          setSelectedItem={setSelectedItem}
        />
      )}

      {/* PRINT FIX */}
      <style>
        {`
          @media print {
            body * {
              visibility: hidden;
            }

            #resume, #resume * {
              visibility: visible;
            }

            #resume {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
            }
          }
        `}
      </style>
    </div>
  );
}

export default Builder;