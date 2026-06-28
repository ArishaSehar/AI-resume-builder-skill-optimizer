
// ======================================
// React Imports
// ======================================

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AnalyzeResume.css";

// ======================================
// Main Component
// ======================================

function AnalyzeResume() {

  const navigate = useNavigate();

  // ======================================
  // Resume Data
  // LocalStorage se resume data lena
  // ======================================

  const [resumeData, setResumeData] =
    useState(null);

  useEffect(() => {

    const storedResume =
      JSON.parse(
        localStorage.getItem(
          "resumeData"
        )
      );

    if (storedResume) {
      setResumeData(
        storedResume
      );
    }

  }, []);

  return (
    <div className="analyze-page">

      {/* Page Heading */}

      <h1>
        AI Resume Analyzer
      </h1>

      {/* Job Role */}

      <h2>
        Job Role:
        {
          resumeData?.title ||
          "Not Available"
        }
      </h2>

      {/* Resume Status */}

      <div className="analysis-card">

        <h3>
          Resume Received Successfully
        </h3>

        <p>
          Your resume is ready for
          AI analysis.
        </p>

      </div>

      {/* Future ATS Score */}

      <div className="analysis-card">

        <h3>
          ATS Score
        </h3>

        <p>
          Coming Soon...
        </p>

      </div>

      {/* Future Suggestions */}

      <div className="analysis-card">

        <h3>
          Suggestions
        </h3>

        <p>
          AI suggestions will
          appear here.
        </p>

      </div>

      {/* Future Missing Keywords */}

      <div className="analysis-card">

        <h3>
          Missing Keywords
        </h3>

        <p>
          Missing keywords will
          appear here.
        </p>

      </div>

      {/* Cover Letter Button */}

      <button
  className="next-btn"
  onClick={() =>
    navigate(
      "/cover-letter"
    )
  }
>
  Generate Cover Letter
</button>

    </div>
  );
}

export default AnalyzeResume;