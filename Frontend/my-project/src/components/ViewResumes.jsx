



// import { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import html2pdf from "html2pdf.js";

// export default function ViewResumes() {
//   const [resumes, setResumes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const resumeRefs = useRef({});

//   useEffect(() => {
//     const fetchResumes = async () => {
//       setError(null);
//       const token = localStorage.getItem("token");
//       if (!token) {
//         setError("You must be logged in to view resumes.");
//         setLoading(false);
//         return;
//       }
//       try {
//         const res = await axios.get("http://localhost:3000/resumes/my", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setResumes(res.data);
//       } catch (err) {
//         console.error(err);
//         setError("Failed to fetch resumes. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchResumes();
//   }, []);

//   const downloadPDF = (resumeId) => {
//     const element = resumeRefs.current[resumeId];
//     if (!element) return alert("Resume element not found!");
//     const button = element.querySelector(".download-btn");
//     if (button) button.style.display = "none"; // hide button during PDF

//     html2pdf().set({
//       margin: 0.5,
//       filename: `${resumes.find(r => r._id === resumeId).name || "resume"}.pdf`,
//       image: { type: "jpeg", quality: 0.98 },
//       html2canvas: { scale: 2, letterRendering: true, useCORS: true },
//       jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
//     }).from(element).save().finally(() => {
//       if (button) button.style.display = "block"; // restore button
//     });
//   };

//   if (loading) return <div style={{ textAlign: "center", marginTop: "80px" }}>Loading resumes...</div>;
//   if (error) return <div style={{ textAlign: "center", marginTop: "80px", color: "red" }}>{error}</div>;
//   if (!resumes.length) return <div style={{ textAlign: "center", marginTop: "80px" }}>No resumes found!</div>;

//   const emojis = {
//     email: "✉️",
//     phone: "📞",
//     address: "📍",
//     skills: "🛠️",
//     experience: "💼",
//     education: "🎓",
//     certification: "🏆",
//     summary: "✨"
//   };

//   // Styles
//   const sectionStyle = {
//     paddingBottom: "12px",
//     borderBottom: "1px solid #E5E7EB",
//     marginBottom: "16px"
//   };

//   const headingStyle = {
//     fontFamily: "Calibri, Helvetica, sans-serif",
//     fontWeight: "bold",
//     fontSize: "14pt",
//     color: "#1E40AF",
//     marginBottom: "6px"
//   };

//   const bodyTextStyle = {
//     fontFamily: "'Times New Roman', serif",
//     fontSize: "11pt",
//     lineHeight: "1.4",
//     marginTop: "4px"
//   };

//   // Skills badges improved with shadow and pill look
//   const badgeContainerStyle = {
//     display: "block",
//     marginTop: "6px",
//     marginBottom: "6px"
//   };

//   const badgeStyle = {
//     display: "inline-block",
//     backgroundColor: "#E0E7FF",
//     color: "#3730A3",
//     padding: "6px 14px",
//     borderRadius: "25px",
//     fontSize: "10pt",
//     lineHeight: "1.3",
//     margin: "4px 4px",
//     boxShadow: "1px 1px 3px rgba(0,0,0,0.15)"
//   };

//   return (
//     <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "32px", gap: "32px" }}>
//       {resumes.map((resume) => (
//         <div
//           key={resume._id}
//           ref={(el) => (resumeRefs.current[resume._id] = el)}
//           style={{
//             backgroundColor: "#fff",
//             padding: "24px",
//             width: "700px",
//             border: "1px solid #ccc",
//             borderRadius: "8px",
//             color: "#333",
//           }}
//         >
//           {/* Name + Contact Info */}
//           <div style={{ ...sectionStyle }}>
//             <h1 style={{
//               fontFamily: "Calibri, Helvetica, sans-serif",
//               fontWeight: "bold",
//               fontSize: "16pt",
//               color: "#1E3A8A",
//               marginBottom: "8px"
//             }}>{resume.name || "Untitled Resume"}</h1>
//             <div style={bodyTextStyle}>
//               {emojis.email} {resume.email || "N/A"} <br />
//               {emojis.phone} {resume.phone || "N/A"} <br />
//               {emojis.address} {resume.address || "N/A"}
//             </div>
//           </div>

//           {/* Professional Summary */}
//           {resume.summary && (
//             <div style={{ ...sectionStyle }}>
//               <h2 style={headingStyle}>{emojis.summary} Professional Summary</h2>
//               <p style={bodyTextStyle}>{resume.summary}</p>
//             </div>
//           )}

//           {/* Skills */}
//           {resume.skills?.length > 0 && (
//             <div style={{ ...sectionStyle }}>
//               <h2 style={headingStyle}>{emojis.skills} Skills</h2>
//               <div style={badgeContainerStyle}>
//                 {resume.skills.map((skill, idx) => (
//                   <span key={idx} style={badgeStyle}>{skill}</span>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Experience */}
//           {resume.experience?.length > 0 && (
//             <div style={{ ...sectionStyle }}>
//               <h2 style={headingStyle}>{emojis.experience} Experience</h2>
//               <ul style={{ paddingLeft: "20px", ...bodyTextStyle }}>
//                 {resume.experience.map((exp, idx) => (
//                   <li key={idx}><strong>{exp.role}</strong> at {exp.company} ({exp.duration}) {exp.description}</li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* Education */}
//           {resume.education?.length > 0 && (
//             <div style={{ ...sectionStyle }}>
//               <h2 style={headingStyle}>{emojis.education} Education</h2>
//               <ul style={{ paddingLeft: "20px", ...bodyTextStyle }}>
//                 {resume.education.map((edu, idx) => (
//                   <li key={idx}>• {edu.degree} - {edu.institution} ({edu.year}){edu.percentage ? ` - ${edu.percentage}%` : ""}</li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* Certification */}
//           {resume.certification && (
//             <div style={{ paddingBottom: "0px", marginBottom: "0px" }}>
//               <h2 style={headingStyle}>{emojis.certification} Certification</h2>
//               <ul style={{ paddingLeft: "20px", ...bodyTextStyle }}>
//                 <li>• {resume.certification}</li>
//               </ul>
//             </div>
//           )}

//           {/* Download Button */}
//           <button
//             className="download-btn"
//             style={{ marginTop: "16px", backgroundColor: "#2563EB", color: "#fff", padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}
//             onClick={() => downloadPDF(resume._id)}
//           >
//             Download PDF
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }



// import { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import html2pdf from "html2pdf.js";

// export default function ViewResumes() {
//   const [resumes, setResumes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const resumeRefs = useRef({});

//   useEffect(() => {
//     const fetchResumes = async () => {
//       setError(null);
//       const token = localStorage.getItem("token");
//       if (!token) {
//         setError("You must be logged in to view resumes.");
//         setLoading(false);
//         return;
//       }
//       try {
//         const res = await axios.get("http://localhost:3000/resumes/my", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setResumes(res.data);
//       } catch (err) {
//         console.error(err);
//         setError("Failed to fetch resumes. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchResumes();
//   }, []);

//   const downloadPDF = (resumeId) => {
//     const element = resumeRefs.current[resumeId];
//     if (!element) return alert("Resume element not found!");
//     const button = element.querySelector(".download-btn");
//     if (button) button.style.display = "none"; // hide button during PDF

//     html2pdf().set({
//       margin: 0.5,
//       filename: `${resumes.find(r => r._id === resumeId).name || "resume"}.pdf`,
//       image: { type: "jpeg", quality: 0.98 },
//       html2canvas: { scale: 2, letterRendering: true, useCORS: true },
//       jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
//     }).from(element).save().finally(() => {
//       if (button) button.style.display = "block"; // restore button
//     });
//   };

//   if (loading) return <div style={{ textAlign: "center", marginTop: "80px" }}>Loading resumes...</div>;
//   if (error) return <div style={{ textAlign: "center", marginTop: "80px", color: "red" }}>{error}</div>;
//   if (!resumes.length) return <div style={{ textAlign: "center", marginTop: "80px" }}>No resumes found!</div>;

//   const emojis = {
//     email: "✉️",
//     phone: "📞",
//     address: "📍",
//     skills: "🛠️",
//     experience: "💼",
//     education: "🎓",
//     certification: "🏆",
//     summary: "✨",
//     role: "💻"
//   };

//   const sectionStyle = { paddingBottom: "12px", borderBottom: "1px solid #E5E7EB", marginBottom: "16px" };
//   const headingStyle = { fontFamily: "Calibri, Helvetica, sans-serif", fontWeight: "bold", fontSize: "14pt", color: "#1E40AF", marginBottom: "6px" };
//   const bodyTextStyle = { fontFamily: "'Times New Roman', serif", fontSize: "11pt", lineHeight: "1.4", marginTop: "4px" };
//   const badgeContainerStyle = { display: "block", marginTop: "6px", marginBottom: "6px" };
//   const badgeStyle = { display: "inline-block", backgroundColor: "#E0E7FF", color: "#3730A3", padding: "6px 14px", borderRadius: "25px", fontSize: "10pt", lineHeight: "1.3", margin: "4px 4px", boxShadow: "1px 1px 3px rgba(0,0,0,0.15)" };

//   return (
//     <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "32px", gap: "32px" }}>
//       {resumes.map((resume) => (
//         <div
//           key={resume._id}
//           ref={(el) => (resumeRefs.current[resume._id] = el)}
//           style={{
//             backgroundColor: "#fff",
//             padding: "24px",
//             width: "700px",
//             border: "1px solid #ccc",
//             borderRadius: "8px",
//             color: "#333",
//           }}
//         >
//           {/* Name + General Role + Contact Info */}
//           <div style={{ ...sectionStyle }}>
//             <h1 style={{ fontFamily: "Calibri, Helvetica, sans-serif", fontWeight: "bold", fontSize: "16pt", color: "#1E3A8A", marginBottom: "4px" }}>
//               {resume.name || "Untitled Resume"}
//             </h1>
//             {resume.role && (
//               <div style={{ fontFamily: "Calibri, Helvetica, sans-serif", fontSize: "12pt", color: "#1E40AF", marginBottom: "6px" }}>
//                 {emojis.role} {resume.role}
//               </div>
//             )}
//             <div style={bodyTextStyle}>
//               {emojis.email} {resume.email || "N/A"} <br />
//               {emojis.phone} {resume.phone || "N/A"} <br />
//               {emojis.address} {resume.address || "N/A"}
//             </div>
//           </div>

//           {/* Professional Summary */}
//           {resume.summary && (
//             <div style={{ ...sectionStyle }}>
//               <h2 style={headingStyle}>{emojis.summary} Professional Summary</h2>
//               <p style={bodyTextStyle}>{resume.summary}</p>
//             </div>
//           )}

//           {/* Skills */}
//           {resume.skills?.length > 0 && (
//             <div style={{ ...sectionStyle }}>
//               <h2 style={headingStyle}>{emojis.skills} Skills</h2>
//               <div style={badgeContainerStyle}>
//                 {resume.skills.map((skill, idx) => (
//                   <span key={idx} style={badgeStyle}>{skill}</span>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Experience */}
//           {resume.experience?.length > 0 && (
//             <div style={{ ...sectionStyle }}>
//               <h2 style={headingStyle}>{emojis.experience} Experience</h2>
//               <ul style={{ paddingLeft: "20px", ...bodyTextStyle }}>
//                 {resume.experience.map((exp, idx) => (
//                   <li key={idx}>
//                     <strong>{exp.experienceRole}</strong> at {exp.company} ({exp.duration}) {exp.description}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* Education */}
//           {resume.education?.length > 0 && (
//             <div style={{ ...sectionStyle }}>
//               <h2 style={headingStyle}>{emojis.education} Education</h2>
//               <ul style={{ paddingLeft: "20px", ...bodyTextStyle }}>
//                 {resume.education.map((edu, idx) => (
//                   <li key={idx}>• {edu.degree} - {edu.institution} ({edu.year}){edu.percentage ? ` - ${edu.percentage}%` : ""}</li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* Certification */}
//           {resume.certification && (
//             <div style={{ paddingBottom: "0px", marginBottom: "0px" }}>
//               <h2 style={headingStyle}>{emojis.certification} Certification</h2>
//               <ul style={{ paddingLeft: "20px", ...bodyTextStyle }}>
//                 <li>• {resume.certification}</li>
//               </ul>
//             </div>
//           )}

//           {/* Download Button */}
//           <button
//             className="download-btn"
//             style={{ marginTop: "16px", backgroundColor: "#2563EB", color: "#fff", padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}
//             onClick={() => downloadPDF(resume._id)}
//           >
//             Download PDF
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }





// src/pages/ViewResumes.jsx
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import html2pdf from "html2pdf.js";

export default function ViewResumes() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const resumeRefs = useRef({});

  useEffect(() => {
    const fetchResumes = async () => {
      setError(null);
      const token = localStorage.getItem("token");
      if (!token) {
        setError("You must be logged in to view resumes.");
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get("http://localhost:3000/resumes/my", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setResumes(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch resumes. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, []);

  const downloadPDF = (resumeId) => {
    const element = resumeRefs.current[resumeId];
    if (!element) return alert("Resume element not found!");
    const button = element.querySelector(".download-btn");
    if (button) button.style.display = "none"; // hide button during PDF

    html2pdf()
      .set({
        margin: 0.5,
        filename: `${resumes.find((r) => r._id === resumeId).name || "resume"}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, letterRendering: true, useCORS: true },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
      })
      .from(element)
      .save()
      .finally(() => {
        if (button) button.style.display = "block"; // restore button
      });
  };

  if (loading)
    return <div style={{ textAlign: "center", marginTop: "80px" }}>Loading resumes...</div>;
  if (error)
    return (
      <div style={{ textAlign: "center", marginTop: "80px", color: "red" }}>{error}</div>
    );
  if (!resumes.length)
    return <div style={{ textAlign: "center", marginTop: "80px" }}>No resumes found!</div>;

  const emojis = {
    email: "✉️",
    phone: "📞",
    address: "📍",
    skills: "🛠️",
    experience: "💼",
    education: "🎓",
    certification: "🏆",
    summary: "✨",
  };

  // Styles
  const sectionStyle = {
    paddingBottom: "12px",
    borderBottom: "1px solid #E5E7EB",
    marginBottom: "16px",
  };

  const headingStyle = {
    fontFamily: "Calibri, Helvetica, sans-serif",
    fontWeight: "bold",
    fontSize: "14pt",
    color: "#1E40AF",
    marginBottom: "6px",
  };

  const bodyTextStyle = {
    fontFamily: "'Times New Roman', serif",
    fontSize: "11pt",
    lineHeight: "1.4",
    marginTop: "4px",
  };

  const badgeContainerStyle = {
    display: "block",
    marginTop: "6px",
    marginBottom: "6px",
  };

  const badgeStyle = {
    display: "inline-block",
    backgroundColor: "#E0E7FF",
    color: "#3730A3",
    padding: "6px 14px",
    borderRadius: "25px",
    fontSize: "10pt",
    lineHeight: "1.3",
    margin: "4px 4px",
    boxShadow: "1px 1px 3px rgba(0,0,0,0.15)",
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "32px",
        gap: "32px",
      }}
    >
      {resumes.map((resume) => (
        <div
          key={resume._id}
          ref={(el) => (resumeRefs.current[resume._id] = el)}
          style={{
            backgroundColor: "#fff",
            padding: "24px",
            width: "700px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            color: "#333",
          }}
        >
          {/* Name + Contact Info */}
          <div style={{ ...sectionStyle }}>
            <h1
              style={{
                fontFamily: "Calibri, Helvetica, sans-serif",
                fontWeight: "bold",
                fontSize: "16pt",
                color: "#1E3A8A",
                marginBottom: "8px",
              }}
            >
              {resume.name || "Untitled Resume"}
            </h1>
            <div style={bodyTextStyle}>
              {emojis.email} {resume.email || "N/A"} <br />
              {emojis.phone} {resume.phone || "N/A"} <br />
              {emojis.address} {resume.address || "N/A"}
            </div>
          </div>

          {/* Professional Summary */}
          {resume.summary && (
            <div style={{ ...sectionStyle }}>
              <h2 style={headingStyle}>{emojis.summary} Professional Summary</h2>
              <div
                style={bodyTextStyle}
                dangerouslySetInnerHTML={{ __html: resume.summary }}
              />
            </div>
          )}

          {/* Skills */}
          {resume.skills?.length > 0 && (
            <div style={{ ...sectionStyle }}>
              <h2 style={headingStyle}>{emojis.skills} Skills</h2>
              <div style={badgeContainerStyle}>
                {resume.skills.map((skill, idx) => (
                  <span key={idx} style={badgeStyle}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {resume.experience?.length > 0 && (
            <div style={{ ...sectionStyle }}>
              <h2 style={headingStyle}>{emojis.experience} Experience</h2>
              <ul style={{ paddingLeft: "20px", ...bodyTextStyle }}>
                {resume.experience.map((exp, idx) => (
                  <li key={idx}>
                    <strong>{exp.role}</strong> at {exp.company} ({exp.duration}){" "}
                    {exp.description}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Education (UG + PG) */}
          {resume.education?.length > 0 && (
            <div style={{ ...sectionStyle }}>
              <h2 style={headingStyle}>{emojis.education} Education</h2>
              <ul style={{ paddingLeft: "20px", ...bodyTextStyle }}>
                {resume.education
                  .filter((edu) => edu.degree !== "HSC") // only UG + PG
                  .map((edu, idx) => (
                    <li key={idx}>
                      • {edu.degree} - {edu.institution} ({edu.year}) in
                      percentage ({edu.percentage || "N/A"})
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {/* Certification */}
          {resume.certification && (
            <div style={{ paddingBottom: "0px", marginBottom: "0px" }}>
              <h2 style={headingStyle}>{emojis.certification} Certification</h2>
              <ul style={{ paddingLeft: "20px", ...bodyTextStyle }}>
                <li>• {resume.certification}</li>
              </ul>
            </div>
          )}

          {/* Download Button */}
          <button
            className="download-btn"
            style={{
              marginTop: "16px",
              backgroundColor: "#2563EB",
              color: "#fff",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
            onClick={() => downloadPDF(resume._id)}
          >
            Download PDF
          </button>
        </div>
      ))}
    </div>
  );
}
