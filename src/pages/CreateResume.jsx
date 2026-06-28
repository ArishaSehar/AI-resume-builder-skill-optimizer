// ======================================
// React Imports
// ======================================

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

// ======================================
// React Icons
// ======================================

import {
  FaPlus,
  FaTrash,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

// ======================================
// CSS Import
// ======================================

import "./CreateResume.css";

// ======================================
// Main Component
// ======================================

function CreateResume() {
  const navigate = useNavigate();

  // ======================================
  // User Data
  // ======================================

  const user =
    JSON.parse(localStorage.getItem("user"));

  // ======================================
  // Resume State
  // ======================================

  const [resume, setResume] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    summary: "",

    experiences: [
  {
    company: "",
    role: "",
    startDate: "",
    endDate: "",
    description: "",
  },
],

    educations: [
  {
    degree: "",
    institute: "",
    startYear: "",
    endYear: "",
  },
],

    strengths: [""],

    skills: [""],
  });


  
  // Resume save hua ya nahi
const [isSaved, setIsSaved] =
  useState(false);



  // ======================================
  // Normal Input Handler
  // ======================================

  const handleChange = (e) => {
    setResume({
      ...resume,
      [e.target.name]: e.target.value,
    });
  };


  // ======================================
// Download Resume PDF
// ======================================

const handleDownloadPDF = () => {
  

  const resumeElement =
    document.querySelector(
      ".resume-preview"
    );

  html2canvas(
    resumeElement
  ).then((canvas) => {

    const imgData =
      canvas.toDataURL("image/png");

    const pdf =
      new jsPDF(
        "p",
        "mm",
        "a4"
      );

    const pdfWidth =
      pdf.internal.pageSize.getWidth();

    const pdfHeight =
      (
        canvas.height *
        pdfWidth
      ) /
      canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save(
      "My-Resume.pdf"
    );

  });

};

  // ======================================
  // Dynamic Field Update
  // ======================================

  const updateArrayField = (
    section,
    index,
    value
  ) => {
    const updated =
      [...resume[section]];

    updated[index] = value;

    setResume({
      ...resume,
      [section]: updated,
    });
  };

  // ======================================
  // Add New Field
  // ======================================

  const addField = (section) => {
    setResume({
      ...resume,

      [section]: [
        ...resume[section],
        "",
      ],
    });
  };

// ======================================
// Add Experience Card
// ======================================

const addExperience = () => {

  setResume({

    ...resume,

    experiences: [

      ...resume.experiences,

      {
        company: "",
        role: "",
        location: "",
        startDate: "",
        endDate: "",
        description: "",
      },

    ],

  });

};

// ======================================
// Update Experience
// ======================================

const updateExperience = (
  index,
  field,
  value
) => {

  const updated =
    [...resume.experiences];

  updated[index][field] =
    value;

  setResume({

    ...resume,

    experiences: updated,

  });

};


// ======================================
// Add Education Card
// ======================================

const addEducation = () => {

  setResume({

    ...resume,

    educations: [

      ...resume.educations,

      {
        degree: "",
        institute: "",
        startYear: "",
        endYear: "",
      },

    ],

  });

};

// ======================================
// Update Education
// ======================================

const updateEducation = (
  index,
  field,
  value
) => {

  const updated =
    [...resume.educations];

  updated[index][field] =
    value;

  setResume({

    ...resume,

    educations: updated,

  });

};
  // ======================================
  // Remove Field
  // ======================================

  const removeField = (
    section,
    index
  ) => {
    const updated =
      [...resume[section]];

    updated.splice(index, 1);

    setResume({
      ...resume,
      [section]: updated,
    });
  };





  
  // ======================================
  // Logout Function
  // ======================================

  const handleLogout = () => {
    localStorage.removeItem("user");

    alert("Logout Successful");

    navigate("/");
  };

  // ======================================
// Save Resume Function
// Resume Data Local Storage Me Save Hoga
// ======================================

const handleSaveResume = () => {

  localStorage.setItem(
    "resumeData",
    JSON.stringify(resume)
  );
  setIsSaved(true);
  alert(
    "Resume Generated Successfully"
  );};

const handleAnalyzeResume = () => {

  const savedResume = {
    ...resume,
    jobRole: resume.title
  };

  localStorage.setItem(
    "resumeData",
    JSON.stringify(savedResume)
  );

  navigate("/analyze-resume");
};

  return (
    <div className="resume-page">
     {/* ==================================
          Navbar
      =================================== */}
      <div className="dashboard-navbar">

        <div className="dashboard-logo">
          AI Resume Builder<span>.</span>
        </div>
        <div className="dashboard-user">
          <p>
            Hi, {user?.name}
          </p>
          <button
            className="logout-btn"
            onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
     {/* ==================================
          Main Container
      =================================== */}

      <div className="resume-container">

        {/* ==================================
            LEFT SIDE FORM
        =================================== */}

        <div className="resume-form">

          <h2>
            Create Resume
          </h2>

          {/* Personal Information */}

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
          />

          <input
            type="text"
            name="title"
            placeholder="Job Title"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            onChange={handleChange}
          />

          <input
            type="text"
            name="linkedin"
            placeholder="LinkedIn URL"
            onChange={handleChange}
          />

          {/* Summary */}

          <textarea
            name="summary"
            placeholder="Professional Summary"
            onChange={handleChange}
          />

{/* Experience */}

<h3>Experience</h3>

{
  resume.experiences.map(
    (exp, index) => (

      <div
        className="experience-card"
        key={index}
      >

        {/* Company */}

        <input
          type="text"
          placeholder="Company Name"
          value={exp.company}
          onChange={(e)=>
            updateExperience(
              index,
              "company",
              e.target.value
            )
          }
        />

        {/* Job Role */}

        <input
          type="text"
          placeholder="Job Title"
          value={exp.role}
          onChange={(e)=>
            updateExperience(
              index,
              "role",
              e.target.value
            )
          }
        />

        {/* Location */}

        <input
          type="text"
          placeholder="Location"
          value={exp.location}
          onChange={(e)=>
            updateExperience(
              index,
              "location",
              e.target.value
            )
          }
        />

        {/* Dates Row */}

        <div className="date-row">

          <input
            type="text"
            placeholder="Start Year"
            value={exp.startDate}
            onChange={(e)=>
              updateExperience(
                index,
                "startDate",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="End Year"
            value={exp.endDate}
            onChange={(e)=>
              updateExperience(
                index,
                "endDate",
                e.target.value
              )
            }
          />

        </div>

        {/* Description */}

        <textarea
          placeholder="Job Description"
          value={exp.description}
          onChange={(e)=>
            updateExperience(
              index,
              "description",
              e.target.value
            )
          }
        />

      </div>

    )
  )
}

<button
  className="add-btn"
  onClick={addExperience}
>
  <FaPlus />
  Add Experience
</button>

          {/* Education */}

         <h3>Education</h3>

{
  resume.educations.map(
    (edu, index) => (

      <div
        className="education-card"
        key={index}
      >

        <input
          type="text"
          placeholder="Degree"
          value={edu.degree}
          onChange={(e)=>
            updateEducation(
              index,
              "degree",
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Institute"
          value={edu.institute}
          onChange={(e)=>
            updateEducation(
              index,
              "institute",
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Start Year"
          value={edu.startYear}
          onChange={(e)=>
            updateEducation(
              index,
              "startYear",
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="End Year"
          value={edu.endYear}
          onChange={(e)=>
            updateEducation(
              index,
              "endYear",
              e.target.value
            )
          }
        />

      </div>

    )
  )
}

<button
  className="add-btn"
  onClick={addEducation}
>
  <FaPlus />
  Add Education
</button>

          {/* Strengths */}

          <h3>Strengths</h3>

          {resume.strengths.map(
            (
              strength,
              index
            ) => (
              <div
                className="dynamic-field"
                key={index}
              >
                <input
                  type="text"
                  placeholder={`Strength ${index + 1}`}
                  value={strength}
                  onChange={(e) =>
                    updateArrayField(
                      "strengths",
                      index,
                      e.target.value
                    )
                  }
                />

                {resume.strengths.length >
                  1 && (
                  <button
                    className="delete-btn"
                    onClick={() =>
                      removeField(
                        "strengths",
                        index
                      )
                    }
                  >
                    <FaTrash />
                  </button>
                )}
              </div>
            )
          )}

          <button
            className="add-btn"
            onClick={() =>
              addField(
                "strengths"
              )
            }
          >
            <FaPlus />
            Add Strength
          </button>

          {/* Skills */}

          <h3>Skills</h3>

          {resume.skills.map(
            (skill, index) => (
              <div
                className="dynamic-field"
                key={index}
              >
                <input
                  type="text"
                  placeholder={`Skill ${index + 1}`}
                  value={skill}
                  onChange={(e) =>
                    updateArrayField(
                      "skills",
                      index,
                      e.target.value
                    )
                  }
                />

                {resume.skills.length >
                  1 && (
                  <button
                    className="delete-btn"
                    onClick={() =>
                      removeField(
                        "skills",
                        index
                      )
                    }
                  >
                    <FaTrash />
                  </button>
                )}
              </div>
            )
          )}

          <button
            className="add-btn"
            onClick={() =>
              addField(
                "skills"
              )
            }
          >
            <FaPlus />
            Add Skill
          </button>

          {/* Save Resume Button */}

<button
  className="save-btn"
  onClick={handleSaveResume}
>
  Save Resume
</button>

<button
  className="analyze-btn"
  disabled={!isSaved}
  onClick={
    handleAnalyzeResume
  }
>
  Analyze Resume
</button>



<button
  className="download-btn"
  disabled={!isSaved}
  onClick={handleDownloadPDF}
>
  Download PDF
</button>

        </div>



        {/* ==================================
            RIGHT SIDE RESUME
        =================================== */}

        <div className="resume-preview">

          <h1>
            {resume.name ||
              "Your Name"}
          </h1>

          <h3>
  {resume.title ||
    "Job Role"}
</h3>

          <div className="contact-info">

            <p>
              <FaEnvelope />
              {resume.email}
            </p>

            <p>
              <FaPhone />
              {resume.phone}
            </p>

            <p>
              <FaMapMarkerAlt />
              {resume.address}
            </p>

            <p>
              <FaLinkedin />
              {resume.linkedin}
            </p>

          </div>

          <hr />

          <h2>Summary</h2>

          <p>
            {resume.summary}
          </p>

         <h2>Experience</h2>

{
  resume.experiences.map(
    (exp, index) => (

      <div
        key={index}
        className="preview-card"
      >

        {/* Job Title */}

        <h4>
          {exp.role}
        </h4>

        {/* Company Name */}
<div className="exp-header">

  <div>
    <h4>{exp.role}</h4>

    <p className="company-name">
      {exp.company}
    </p>
  </div>

  <div className="exp-right">
    <p>{exp.location}</p>

    <p>
      {exp.startDate} - {exp.endDate}
    </p>
  </div>

</div>

<ul>
  <li>{exp.description}</li>
</ul>
        
      </div>

    )
  )
}

         <h2>Education</h2>

{
  resume.educations.map(
    (edu, index) => (

      <div
        key={index}
        className="preview-card"
      >

        <h4>
          {edu.degree}
        </h4>

        <strong>
          {edu.institute}
        </strong>

        <p>
          {edu.startYear}
          {" - "}
          {edu.endYear}
        </p>

      </div>

    )
  )
}

          <h2>Strengths</h2>

          <ul>

            {resume.strengths.map(
              (
                strength,
                index
              ) => (
                <li key={index}>
                  {strength}
                </li>
              )
            )}

          </ul>

          <h2>Skills</h2>

          <div className="skills-preview">

            {resume.skills.map(
              (
                skill,
                index
              ) => (
                <span
                  key={index}
                  className="skill-tag"
                >
                  {skill}
                </span>
              )
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default CreateResume;