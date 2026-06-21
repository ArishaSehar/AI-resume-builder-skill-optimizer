// Import Hero CSS
import "./Hero.css";


// Hero Component
function Hero() {
  return (
   <section id="hero" className="hero">

      {/* Left Side Content */}
      <div className="hero-left">

        {/* Users Counter */}
        <div className="user-box">

          {/* User Avatars */}
          <div className="avatars">
            👨 👩 👨 👩
          </div>

          {/* Counter Text */}
          <p>
            <span>10,000+</span> professionals already
            building better resumes
          </p>

        </div>

        {/* Main Heading */}
        <h1>
          Make Your Resume
          <br />
          Irresistible.
          <br />
          <span>Get Hired Faster.</span>
        </h1>

        {/* Description */}
        <p className="hero-text">
          AI-powered resume builder that creates,
          optimizes and ranks your resume higher.
        </p>

        {/* CTA Button */}
        <button className="hero-btn">
          Get Started Now →
        </button>

      </div>

     {/* Resume Preview Card */}
<div className="resume-card">

  <div className="profile-row">

    <div className="profile-circle"></div>

    <div>
      <h3>James Anderson</h3>
      <p>Product Designer</p>
    </div>

  </div>

  <div className="line"></div>
  <div className="line short"></div>

  <div className="line"></div>
  <div className="line short"></div>

  <div className="line"></div>

</div>

    </section>
  );
}

// Export Hero Component
export default Hero;