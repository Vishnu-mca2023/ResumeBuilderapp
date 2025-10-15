// import { useState } from "react";
// import { createResume } from "../api/resumeApi";
// import { useNavigate } from "react-router-dom";
// import {
//   UserIcon,
//   EnvelopeIcon,
//   PhoneIcon,
//   MapPinIcon,
//   BriefcaseIcon,
//   WrenchScrewdriverIcon,
//   DocumentTextIcon,
//   SparklesIcon,
//   CheckBadgeIcon,
// } from "@heroicons/react/24/outline";

// export default function CreateResume() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     generalRole: "",
//     summary: "",
//     skills: "",
//     portfolio: "",
//     hscSchool: "",
//     hscYear: "",
//     hscPercentage: "",
//     ugDegree: "",
//     ugInstitution: "",
//     ugYear: "",
//     ugPercentage: "",
//     pgDegree: "",
//     pgInstitution: "",
//     pgYear: "",
//     pgPercentage: "",
//     certification: "",
//     company: "",
//     experienceRole: "",
//     duration: "",
//     description: "",
//   });

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const generateSummary = () => {
//     if (!formData.skills.trim() || !formData.generalRole.trim()) {
//       alert("⚠️ Please enter skills and role to generate the summary!");
//       return;
//     }

//     const skillsList = formData.skills
//       .split(",")
//       .map((s) => s.trim())
//       .filter(Boolean);

//     // Education text (UG + PG only)
//     let educationText = "";
//     if (formData.pgDegree) {
//       educationText += `PG in ${formData.pgDegree} from ${formData.pgInstitution} in percentage (${formData.pgPercentage || "N/A"}). `;
//     }
//     if (formData.ugDegree) {
//       educationText += `UG in ${formData.ugDegree} from ${formData.ugInstitution} in percentage (${formData.ugPercentage || "N/A"}). `;
//     }

//     // Experience text
//     let experienceText = "";
//     if (formData.company && formData.experienceRole) {
//       experienceText = `Previously worked as ${formData.experienceRole} at ${formData.company}. `;
//     }

//     // Professional phrases
//     const professionalText =
//       "Highly motivated and dedicated to continuous learning, improving processes, and driving innovation. Committed to achieving goals efficiently while maintaining professional excellence.";

//     // Final summary
//     const summary = `Skilled <b>${formData.generalRole}</b> with expertise in ${skillsList.join(
//       ", "
//     )}. ${educationText}${experienceText}${professionalText}`;

//     setFormData((prev) => ({ ...prev, summary }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const required = [
//       "name",
//       "email",
//       "phone",
//       "address",
//       "summary",
//       "skills",
//       "ugDegree",
//       "ugInstitution",
//       "ugYear",
//       "ugPercentage",
//       "certification",
//       "generalRole",
//     ];

//     for (const field of required) {
//       if (!formData[field]) {
//         alert(`⚠️ Please fill out the ${field} field.`);
//         return;
//       }
//     }

//     try {
//       const resumeData = {
//         ...formData,
//         skills: formData.skills.split(",").map((s) => s.trim()),
//         education: [
//           {
//             degree: formData.ugDegree,
//             institution: formData.ugInstitution,
//             year: formData.ugYear,
//             percentage: formData.ugPercentage,
//           },
//           formData.pgDegree
//             ? {
//                 degree: formData.pgDegree,
//                 institution: formData.pgInstitution,
//                 year: formData.pgYear,
//                 percentage: formData.pgPercentage,
//               }
//             : null,
//           formData.hscSchool
//             ? {
//                 degree: "HSC",
//                 institution: formData.hscSchool,
//                 year: formData.hscYear,
//                 percentage: formData.hscPercentage,
//               }
//             : null,
//         ].filter(Boolean),
//         experience: formData.company
//           ? [
//               {
//                 company: formData.company,
//                 role: formData.experienceRole,
//                 duration: formData.duration,
//                 description: formData.description,
//               },
//             ]
//           : [],
//         portfolio: formData.portfolio,
//         role: formData.generalRole,
//         certification: formData.certification,
//       };

//       await createResume(resumeData);
//       alert("🎉 Resume created successfully!");
//       navigate("/view-resumes");
//     } catch (err) {
//       console.error(err);
//       alert("❌ Failed to create resume!");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start pt-6">
//       <div className="w-full max-w-4xl bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">
//         <h2 className="text-3xl font-bold text-center mb-6 flex items-center justify-center gap-2">
//           <DocumentTextIcon className="w-8 h-8 text-blue-600" />
//           Create Your Resume
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Personal Info */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="flex items-center gap-2">
//               <UserIcon className="w-5 h-5 text-blue-500" />
//               <input
//                 name="name"
//                 placeholder="Full Name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//             </div>
//             <div className="flex items-center gap-2">
//               <EnvelopeIcon className="w-5 h-5 text-blue-500" />
//               <input
//                 name="email"
//                 placeholder="Email"
//                 type="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//             </div>
//             <div className="flex items-center gap-2">
//               <PhoneIcon className="w-5 h-5 text-blue-500" />
//               <input
//                 name="phone"
//                 placeholder="Phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//             </div>
//             <div className="flex items-center gap-2">
//               <MapPinIcon className="w-5 h-5 text-blue-500" />
//               <input
//                 name="address"
//                 placeholder="Address"
//                 value={formData.address}
//                 onChange={handleChange}
//                 className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//             </div>
//           </div>

//           {/* Portfolio & Role */}
//           <input
//             name="portfolio"
//             placeholder="Portfolio Link"
//             value={formData.portfolio}
//             onChange={handleChange}
//             className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//           />
//           <input
//             name="generalRole"
//             placeholder="General Role (Frontend/Backend Developer)"
//             value={formData.generalRole}
//             onChange={handleChange}
//             className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//           />

//           {/* Skills */}
//           <div>
//             <h3 className="flex items-center gap-2 text-lg font-semibold">
//               <WrenchScrewdriverIcon className="w-5 h-5 text-blue-500" /> Skills
//             </h3>
//             <input
//               name="skills"
//               placeholder="Skills (comma separated)"
//               value={formData.skills}
//               onChange={handleChange}
//               className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//             />
//           </div>

//           {/* Education Section (UG, PG, HSC) */}
//           <div>
//             <h3 className="text-lg font-semibold text-blue-700 mb-2">
//               🎓 Education
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//               {/* UG */}
//               <input
//                 name="ugDegree"
//                 placeholder="UG Degree *"
//                 value={formData.ugDegree}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//                 required
//               />
//               <input
//                 name="ugInstitution"
//                 placeholder="UG Institution *"
//                 value={formData.ugInstitution}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//                 required
//               />
//               <input
//                 name="ugYear"
//                 placeholder="UG Year *"
//                 value={formData.ugYear}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//                 required
//               />
//               <input
//                 name="ugPercentage"
//                 placeholder="UG Percentage *"
//                 value={formData.ugPercentage}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//                 required
//               />

//               {/* PG */}
//               <input
//                 name="pgDegree"
//                 placeholder="PG Degree (optional)"
//                 value={formData.pgDegree}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//               <input
//                 name="pgInstitution"
//                 placeholder="PG Institution (optional)"
//                 value={formData.pgInstitution}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//               <input
//                 name="pgYear"
//                 placeholder="PG Year (optional)"
//                 value={formData.pgYear}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//               <input
//                 name="pgPercentage"
//                 placeholder="PG Percentage (optional)"
//                 value={formData.pgPercentage}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />

//               {/* HSC */}
//               <input
//                 name="hscSchool"
//                 placeholder="HSC School (optional)"
//                 value={formData.hscSchool}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//               <input
//                 name="hscYear"
//                 placeholder="HSC Year (optional)"
//                 value={formData.hscYear}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//               <input
//                 name="hscPercentage"
//                 placeholder="HSC Percentage (optional)"
//                 value={formData.hscPercentage}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//             </div>
//           </div>

//           {/* Certification */}
//           <div>
//             <h3 className="flex items-center gap-2 text-lg font-semibold">
//               <CheckBadgeIcon className="w-5 h-5 text-blue-500" /> Certification
//             </h3>
//             <input
//               name="certification"
//               placeholder="Certification"
//               value={formData.certification}
//               onChange={handleChange}
//               className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//             />
//           </div>

//           {/* Experience */}
//           <div>
//             <h3 className="flex items-center gap-2 text-lg font-semibold">
//               <BriefcaseIcon className="w-5 h-5 text-blue-500" /> Experience (Optional)
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <input
//                 name="company"
//                 placeholder="Company"
//                 value={formData.company}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//               <input
//                 name="experienceRole"
//                 placeholder="Role in Company"
//                 value={formData.experienceRole}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//               <input
//                 name="duration"
//                 placeholder="Duration"
//                 value={formData.duration}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//               <input
//                 name="description"
//                 placeholder="Description"
//                 value={formData.description}
//                 onChange={handleChange}
//                 className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
//               />
//             </div>
//           </div>

//           {/* Summary */}
//           <div>
//             <h3 className="flex items-center gap-2 text-lg font-semibold">
//               <SparklesIcon className="w-5 h-5 text-blue-500" /> Professional Summary
//             </h3>
//             <textarea
//               name="summary"
//               placeholder="Summary"
//               value={formData.summary}
//               onChange={handleChange}
//               className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 min-h-[100px]"
//             />
//             <button
//               type="button"
//               onClick={generateSummary}
//               className="mt-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
//             >
//               Generate Summary
//             </button>
//           </div>

//           <button
//             type="submit"
//             className="w-full py-3 mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200 flex items-center justify-center gap-2"
//           >
//             <DocumentTextIcon className="w-5 h-5" /> Save Resume
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { FaLinkedin } from "react-icons/fa";
import { createResume } from "../api/resumeApi";
import { useNavigate, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  BriefcaseIcon,
  WrenchScrewdriverIcon,
  DocumentTextIcon,
  SparklesIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";

export default function CreateResume() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    generalRole: "",
    summary: "",
    skills: "",
    portfolio: "",
    hscSchool: "",
    hscYear: "",
    hscPercentage: "",
    ugDegree: "",
    ugInstitution: "",
    ugYear: "",
    ugPercentage: "",
    pgDegree: "",
    pgInstitution: "",
    pgYear: "",
    pgPercentage: "",
    certification: "",
    company: "",
    experienceRole: "",
    duration: "",
    description: "",
  });

  // =========================
  // LinkedIn Prefill
  // =========================
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const linkedInUser = params.get("user");
    if (linkedInUser) {
      try {
        const data = JSON.parse(decodeURIComponent(linkedInUser));
        const prefillData = {
          name: data.fullName || "",
          email: data.email || "",
          portfolio: data.profilePicture || "",
          generalRole: data.headline || "",
          skills: data.skills ? data.skills.join(", ") : "",
        };
        setFormData((prev) => {
          const updated = { ...prev, ...prefillData };
          return { ...updated, summary: generateAutoSummary(updated) };
        });
        toast.success("✅ LinkedIn data loaded successfully!");
      } catch (err) {
        console.error("LinkedIn parse error", err);
        toast.error("❌ Failed to fetch LinkedIn data");
      }
    }
  }, [location.search]);

const handleChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
};

const generateAutoSummary = (data) => {
  if (!data.skills?.trim() || !data.generalRole?.trim()) return "";

  const skillsList = data.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  let educationText = "";
  if (data.pgDegree) {
    educationText += `PG in ${data.pgDegree} from ${data.pgInstitution} (${data.pgPercentage || "N/A"}%). `;
  }
  if (data.ugDegree) {
    educationText += `UG in ${data.ugDegree} from ${data.ugInstitution} (${data.ugPercentage || "N/A"}%). `;
  }
  if (data.hscSchool) {
    educationText += `HSC from ${data.hscSchool} (${data.hscPercentage || "N/A"}%). `;
  }

  let experienceText = "";
  if (data.company && data.experienceRole) {
    experienceText = `Previously worked as ${data.experienceRole} at ${data.company}. `;
  }

  const professionalText =
    "Highly motivated and dedicated to continuous learning, improving processes, and driving innovation. Committed to achieving goals efficiently while maintaining professional excellence.";

  return `Skilled ${data.generalRole} with expertise in ${skillsList.join(
    ", "
  )}. ${educationText}${experienceText}${professionalText}`;
};

const generateSummary = () => {
  const { skills, generalRole } = formData;

  // ✅ Check for required fields before generating
  if (!skills?.trim() || !generalRole?.trim()) {
    toast.error("⚠️ Please fill in both 'Skills' and 'General Role' before generating a summary!");
    return;
  }

  const summary = generateAutoSummary(formData);

  // ✅ Double-check that summary generation succeeded
  if (!summary.trim()) {
    toast.error("⚠️ Cannot generate summary. Please check your entered details!");
    return;
  }

  setFormData((prev) => ({ ...prev, summary }));
  toast.success("✅ Summary generated successfully!");
};


  const handleSubmit = async (e) => {
    e.preventDefault();

    const required = [
      "name",
      "email",
      "phone",
      "address",
      "summary",
      "skills",
      "ugDegree",
      "ugInstitution",
      "ugYear",
      "ugPercentage",
      "certification",
      "generalRole",
    ];

    for (const field of required) {
      if (!formData[field]) {
        toast.error(`⚠️ Please fill out the ${field} field.`);
        return;
      }
    }

    try {
      const resumeData = {
        ...formData,
        skills: formData.skills.split(",").map((s) => s.trim()),
        education: [
          {
            degree: formData.ugDegree,
            institution: formData.ugInstitution,
            year: formData.ugYear,
            percentage: formData.ugPercentage,
          },
          formData.pgDegree
            ? {
                degree: formData.pgDegree,
                institution: formData.pgInstitution,
                year: formData.pgYear,
                percentage: formData.pgPercentage,
              }
            : null,
          formData.hscSchool
            ? {
                degree: "HSC",
                institution: formData.hscSchool,
                year: formData.hscYear,
                percentage: formData.hscPercentage,
              }
            : null,
        ].filter(Boolean),
        experience: formData.company
          ? [
              {
                company: formData.company,
                role: formData.experienceRole,
                duration: formData.duration,
                description: formData.description,
              },
            ]
          : [],
        portfolio: formData.portfolio,
        role: formData.generalRole,
        certification: formData.certification,
      };

      await createResume(resumeData);
      toast.success("🎉 Resume created successfully!");
      navigate("/view-resumes");
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to create resume!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start pt-6">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-center mb-6 flex items-center justify-center gap-2">
          <DocumentTextIcon className="w-8 h-8 text-blue-600" />
          Create Your Resume
        </h2>

        {/* LinkedIn Login */}
        <div className="flex justify-center mb-4">
         <a
  href="http://localhost:3000/auth/linkedin"
  className="flex items-center px-6 py-3 bg-[#0A66C2] hover:bg-[#084B8A] text-white rounded-lg font-semibold transition"
>
  <FaLinkedin className="mr-2 text-white" />
  Connect with LinkedIn
</a>

        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-blue-500" />
              <input
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div className="flex items-center gap-2">
              <EnvelopeIcon className="w-5 h-5 text-blue-500" />
              <input
                name="email"
                placeholder="Email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div className="flex items-center gap-2">
              <PhoneIcon className="w-5 h-5 text-blue-500" />
              <input
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div className="flex items-center gap-2">
              <MapPinIcon className="w-5 h-5 text-blue-500" />
              <input
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Portfolio & Role */}
          <input
            name="portfolio"
            placeholder="Portfolio Link"
            value={formData.portfolio}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="generalRole"
            placeholder="General Role (Frontend/Backend Developer)"
            value={formData.generalRole}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />

          {/* Skills */}
          <div>
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <WrenchScrewdriverIcon className="w-5 h-5 text-blue-500" /> Skills
            </h3>
            <input
              name="skills"
              placeholder="Skills (comma separated)"
              value={formData.skills}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Education Section (UG, PG, HSC) */}
          <div>
            <h3 className="text-lg font-semibold text-blue-700 mb-2">
              🎓 Education
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* UG */}
              <input
                name="ugDegree"
                placeholder="UG Degree *"
                value={formData.ugDegree}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
                required
              />
              <input
                name="ugInstitution"
                placeholder="UG Institution *"
                value={formData.ugInstitution}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
                required
              />
              <input
                name="ugYear"
                placeholder="UG Year *"
                value={formData.ugYear}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
                required
              />
              <input
                name="ugPercentage"
                placeholder="UG Percentage *"
                value={formData.ugPercentage}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
                required
              />

              {/* PG */}
              <input
                name="pgDegree"
                placeholder="PG Degree (optional)"
                value={formData.pgDegree}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="pgInstitution"
                placeholder="PG Institution (optional)"
                value={formData.pgInstitution}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="pgYear"
                placeholder="PG Year (optional)"
                value={formData.pgYear}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="pgPercentage"
                placeholder="PG Percentage (optional)"
                value={formData.pgPercentage}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />

              {/* HSC */}
              <input
                name="hscSchool"
                placeholder="HSC School (optional)"
                value={formData.hscSchool}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="hscYear"
                placeholder="HSC Year (optional)"
                value={formData.hscYear}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="hscPercentage"
                placeholder="HSC Percentage (optional)"
                value={formData.hscPercentage}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Certification */}
          <div>
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <CheckBadgeIcon className="w-5 h-5 text-blue-500" /> Certification
            </h3>
            <input
              name="certification"
              placeholder="Certification"
              value={formData.certification}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Experience */}
          <div>
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <BriefcaseIcon className="w-5 h-5 text-blue-500" /> Experience (Optional)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="company"
                placeholder="Company"
                value={formData.company}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="experienceRole"
                placeholder="Role in Company"
                value={formData.experienceRole}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="duration"
                placeholder="Duration"
                value={formData.duration}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <SparklesIcon className="w-5 h-5 text-blue-500" /> Professional Summary
            </h3>
            <textarea
              name="summary"
              placeholder="Summary"
              value={formData.summary}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 min-h-[100px]"
            />
            <button
              type="button"
              onClick={generateSummary}
              className="mt-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Generate Summary
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200 flex items-center justify-center gap-2"
          >
            <DocumentTextIcon className="w-5 h-5" /> Save Resume
          </button>
        </form>
      </div>
    </div>
  );
}
