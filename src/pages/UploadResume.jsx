import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./UploadResume.css";

function UploadResume() {

  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user"));

  const [file, setFile] =
    useState(null);

    // Job Role State
const [jobRole, setJobRole] =
  useState("");

  const [isUploaded, setIsUploaded] =
  useState(false);

  // File Select Function
  const handleFileChange = (e) => {

    setFile(
      e.target.files[0]
    );

  };


  // Upload Function
  const handleUpload = () => {

    if (!file) {
  alert(
    "Please select a resume first."
  );

  return;
}

if (!jobRole) {
  alert(
    "Please enter target job role."
  );

  return;
}

    alert(
  `Resume uploaded for ${jobRole} role successfully!`
);
setIsUploaded(true);
    console.log(file);
  };



// ======================================
// Analyze Uploaded Resume
// Upload source ke sath analyzer page par bhejna
// ======================================

const handleAnalyzeResume = () => {

  // Upload ke bina analyze nahi karne dena
  if (!isUploaded) {

    alert(
      "Please upload your resume first."
    );

    return;
  }

  const uploadData = {
    source: "upload",
    jobRole: jobRole,
    fileName: file?.name
  };

  localStorage.setItem(
    "uploadResumeData",
    JSON.stringify(uploadData)
  );

  navigate(
    "/analyze-resume"
  );
};
  
  // Logout Function
  const handleLogout = () => {

    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className="upload-page">

      {/* Navbar */}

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
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div>

      {/* Upload Card */}

      <div className="upload-container">

        <div className="upload-card">

          <h1>
            Upload Resume
          </h1>

          <p>
            Upload your existing
            resume in PDF, DOC or
            DOCX format.
          </p>

          <div className="upload-box">

            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={
                handleFileChange
              }
            />

            <p>
              Drag & Drop Resume
            </p>

            <span>
              or choose file
            </span>

          </div>

          {
            file && (
              <div className="selected-file">

                Selected File:

                <strong>
                  {file.name}
                </strong>

              </div>
            )
          }

{
  file && (
    <div className="job-role-box">

      <label>
        Enter Target Job Role
      </label>

      <input
        type="text"
        placeholder="Example: Frontend Developer"
        value={jobRole}
        onChange={(e) =>
          setJobRole(
            e.target.value
          )
        }
      />

    </div>
  )
}

          <button
            className="upload-btn"
            onClick={handleUpload}
          >
            Upload Resume
          </button>

          {
  file && jobRole && (
    <button
      className="analyze-btn"
      onClick={handleAnalyzeResume}
    >
      Analyze Resume
    </button>
  )
}

        </div>

      </div>

    </div>
  );
}

export default UploadResume;