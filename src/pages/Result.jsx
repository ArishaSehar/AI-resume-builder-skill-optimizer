// ======================================
// CSS Import
// ======================================

import "./Result.css";

// ======================================
// Main Component
// ======================================

function Result() {

  const score =
    localStorage.getItem(
      "interviewScore"
    ) || 0;

  const source =
    localStorage.getItem(
      "source"
    );

  return (

    <div className="result-page">

      <div className="result-card">

        {/* Heading */}

        <h1>
          Final Assessment
        </h1>

        {/* Interview Score */}

        <div className="score-circle">

          {score}%

        </div>

        <h2>
          Interview Performance
        </h2>

        {/* ATS Score */}

        <div className="result-box">

          <h3>
            ATS Score
          </h3>

          <p>
            82%
          </p>

        </div>

        {/* Match Percentage */}

        <div className="result-box">

          <h3>
            Resume Match
          </h3>

          <p>
            87%
          </p>

        </div>

        {/* Strengths */}

        <div className="result-box">

          <h3>
            Strengths
          </h3>

          <ul>
            <li>
              Strong technical skills
            </li>

            <li>
              Good communication
            </li>

            <li>
              Relevant experience
            </li>
          </ul>

        </div>

        {/* Improvements */}

        <div className="result-box">

          <h3>
            Areas to Improve
          </h3>

          <ul>
            <li>
              Add more achievements
            </li>

            <li>
              Improve ATS keywords
            </li>

            <li>
              Practice technical interviews
            </li>
          </ul>

        </div>

        {/* Download Buttons */}

        {
          source === "builder" && (

            <button className="download-btn">

              Download Resume

            </button>

          )
        }

        <button className="download-btn">

          Download Cover Letter

        </button>

      </div>

    </div>

  );
}

export default Result;