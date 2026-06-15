import { useState } from "react";

function Form({ addData, selectedItem, updateData, formData, setFormData }) {
  const [step, setStep] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedItem) {
      updateData(selectedItem._id, formData);
    } else {
      addData(formData);
    }

    setStep(1);
  };

  return (
    <form className="card p-4 shadow-lg" onSubmit={handleSubmit}>
      <h4>Create Resume (Step {step}/5)</h4>

      {/* STEP 1 - PERSONAL */}
      {step === 1 && (
        <>
          <input
            className="form-control mb-3"
            placeholder="Name"
            value={formData.personalInfo.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                personalInfo: {
                  ...formData.personalInfo,
                  name: e.target.value,
                },
              })
            }
          />

          <input
            className="form-control mb-3"
            placeholder="Email"
            value={formData.personalInfo.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                personalInfo: {
                  ...formData.personalInfo,
                  email: e.target.value,
                },
              })
            }
          />

          <button type="button" onClick={() => setStep(2)}>
            Next →
          </button>
        </>
      )}

      {/* STEP 2 - SKILLS */}
      {step === 2 && (
        <>
          <input
            className="form-control mb-3"
            placeholder="Skills (comma or space separated)"
            value={formData.skills.join(", ")}
            onChange={(e) =>
              setFormData({
                ...formData,
                skills: e.target.value
                  .split(/[,\s]+/)
                  .map((s) => s.trim())
                  .filter((s) => s),
              })
            }
          />

          <button type="button" onClick={() => setStep(1)}>
            ← Back
          </button>
          <button type="button" onClick={() => setStep(3)}>
            Next →
          </button>
        </>
      )}

      {/* STEP 3 - EDUCATION */}
      {step === 3 && (
        <>
          <input
            className="form-control mb-3"
            placeholder="Education"
            value={formData.education}
            onChange={(e) =>
              setFormData({
                ...formData,
                education: e.target.value,
              })
            }
          />

          <button type="button" onClick={() => setStep(2)}>
            ← Back
          </button>
          <button type="button" onClick={() => setStep(4)}>
            Next →
          </button>
        </>
      )}

      {/* STEP 4 - EXPERIENCE */}
      {step === 4 && (
        <>
          <input
            className="form-control mb-3"
            placeholder="Experience"
            value={formData.experience}
            onChange={(e) =>
              setFormData({
                ...formData,
                experience: e.target.value,
              })
            }
          />

          <button type="button" onClick={() => setStep(3)}>
            ← Back
          </button>
          <button type="button" onClick={() => setStep(5)}>
            Next →
          </button>
        </>
      )}

      {/* ✅ STEP 5 - PROFESSIONAL SUMMARY (FIXED) */}
      {step === 5 && (
        <>
          <textarea
            className="form-control mb-3"
            placeholder="Professional Summary"
            value={formData.summary || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                summary: e.target.value, // 🔥 FIX
              })
            }
          />

          <button type="button" onClick={() => setStep(4)}>
            ← Back
          </button>
          <button type="submit">Submit</button>
        </>
      )}
    </form>
  );
}

export default Form;