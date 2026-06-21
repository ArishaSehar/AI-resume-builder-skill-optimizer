// Import CSS file
import "./Advantages.css";

// Advantages Component
function Advantages() {
  return (
  <section id="advantages">

      {/* Left Side Content */}
      <div className="advantages-left">

        {/* Section Label */}
        <span className="section-tag">
          WHY CHOOSE US
        </span>

        {/* Main Heading */}
        <h2>
          Why Professionals Choose
          <br />
          Our AI Resume Platform
        </h2>

        {/* Description */}
        <p>
          Build stronger resumes with AI-powered tools
          designed to improve ATS performance, optimize
          content, and help you stand out in today's
          competitive job market.
        </p>

      </div>

      {/* Right Side Cards */}
      <div className="advantages-right">

        {/* ATS Optimization Card */}
        <div className="adv-card">

          <h3>ATS Optimization</h3>

          <p>
            Improve resume compatibility with
            Applicant Tracking Systems.
          </p>

        </div>

        {/* AI Content Suggestion Card */}
        <div className="adv-card">

          <h3>AI Content Suggestions</h3>

          <p>
            Generate professional content
            recommendations instantly.
          </p>

        </div>

        {/* Real Time Analytics Card */}
        <div className="adv-card">

          <h3>Real-Time Analytics</h3>

          <p>
            Track resume performance and
            optimization scores in real time.
          </p>

        </div>

      </div>

    </section>
  );
}

// Export component
export default Advantages;