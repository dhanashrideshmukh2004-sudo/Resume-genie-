function Resume({ data }) {
  return (
    <div className="resume-container">
      <div className="resume-header">
        <h1>{data.name}</h1>
        <p>{data.email}</p>
        <p>{data.phone}</p>
      </div>

      <div className="resume-section">
        <h3>Education</h3>
        <p>{data.education}</p>
      </div>

      <div className="resume-section">
        <h3>Skills</h3>
        <p>{data.skills}</p>
      </div>

      <div className="resume-section">
        <h3>Experience</h3>
        <p>{data.experience}</p>
      </div>
    </div>
  );
}

export default Resume;