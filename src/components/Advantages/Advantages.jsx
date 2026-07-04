// Import CSS file
import "./Advantages.css";

// Advantages Component
function Advantages() {
  return (
  <section className="advantages">

  <div className="advantages-left">

    <span className="section-tag">
      WHY CHOOSE US
    </span>

    <h2>
      Why Professionals Choose
      <br />
      Our AI Resume Platform
    </h2>

    <p>
      Build stronger resumes with AI-powered tools designed to improve ATS
      performance, optimize content, and help you stand out in today's
      competitive job market.
    </p>

  </div>

  <div className="advantages-right">

    <div className="adv-card">

      <div className="icon-circle">
        🛡️
      </div>

      <div>

        <h3>ATS Optimization</h3>

        <p>
          Improve resume compatibility with Applicant Tracking Systems.
        </p>

      </div>

    </div>

    <div className="adv-card">

      <div className="icon-circle">
        🤖
      </div>

      <div>

        <h3>AI Content Suggestions</h3>

        <p>
          Generate professional content recommendations instantly.
        </p>

      </div>

    </div>

    <div className="adv-card">

      <div className="icon-circle">
        📈
      </div>

      <div>

        <h3>Real-Time Analytics</h3>

        <p>
          Track resume performance and optimization scores in real time.
        </p>

      </div>

    </div>

  </div>

</section>
  );
}

// Export component
export default Advantages;