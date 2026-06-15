export const generateSummary = (formData) => {
  const name = formData.personalInfo.name || "Candidate";
  const skills = (formData.skills || []).join(", ");

  return `Enthusiastic and motivated ${name} with skills in ${skills}. Passionate about learning new technologies and building impactful projects. Looking for an opportunity to grow and contribute to the organization.`;
};