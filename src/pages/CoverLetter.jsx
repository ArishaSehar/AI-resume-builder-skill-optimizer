// ======================================
// CSS Import
// ======================================

import "./CoverLetter.css";

// ======================================
// React Router Import
// ======================================

import { useNavigate } from "react-router-dom";

// ======================================
// Cover Letter Download Function
// ======================================

const handleDownloadCoverLetter = () => {

  const coverLetter = `
Dear Hiring Manager,

I am excited to apply for this opportunity and believe my skills and experience make me a strong candidate for this position.

My background aligns well with the job requirements and I am confident I can contribute effectively to your team.

Thank you for your time and consideration.

Sincerely,

Candidate Name
  `;

  const blob = new Blob(
    [coverLetter],
    {
      type: "text/plain"
    }
  );

  const url =
    window.URL.createObjectURL(
      blob
    );

  const link =
    document.createElement("a");

  link.href = url;

  link.download =
    "CoverLetter.txt";

  link.click();

  window.URL.revokeObjectURL(
    url
  );
};

// ======================================
// Main Component
// ======================================

function CoverLetter() {

  const navigate = useNavigate();

  // ======================================
  // Source Check
  // builder = Create Resume
  // upload = Upload Resume
  // ======================================

  const source =
    localStorage.getItem(
      "source"
    );

  return (

    <div className="cover-page">

      <div className="cover-card">

        {/* Heading */}

        <h1>
          AI Cover Letter
        </h1>

        {/* Description */}

        <p className="cover-subtitle">
          Your AI generated cover letter
          will appear here.
        </p>

        {/* Cover Letter Preview */}

        <div className="cover-preview">

          <p>
            Dear Hiring Manager,
          </p>

          <p>
            I am excited to apply for this
            opportunity and believe my
            skills and experience make me
            a strong candidate for this
            position.
          </p>

          <p>
            My background aligns well with
            the job requirements and I am
            confident I can contribute
            effectively to your team.
          </p>

          <p>
            Thank you for your time and
            consideration.
          </p>

          <p>
            Sincerely,
          </p>

          <p>
            Candidate Name
          </p>

        </div>

        {/* ======================================
            Download Resume
            Sirf Create Resume Users Ke Liye
        ====================================== */}

        {
          source === "builder" && (

            <button
              className="download-btn"
            >
              Download Resume
            </button>

          )
        }

        {/* Cover Letter Download */}

        <button
  className="download-btn"
  onClick={
    handleDownloadCoverLetter
  }
>
  Download Cover Letter
</button>

        {/* Interview Questions */}

        <button
          className="interview-btn"
          onClick={() =>
            navigate(
              "/interview-questions"
            )
          }
        >
          Generate Interview Questions
        </button>

      </div>

    </div>

  );
}

export default CoverLetter;