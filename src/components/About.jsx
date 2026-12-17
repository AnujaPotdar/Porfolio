
function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Get to know me</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-content">
          <div className="about-visual">
            <div className="about-image">
              <img
                src="/anuja-profile.jpg"
                alt="Anuja Sudhakar Potdar"
              />
            </div>
          </div>

          <div className="about-text">
            <p className="about-intro">
              I'm a <span className="highlight">Computer Science student</span>
              pursuing B.Tech at
              <span className="highlight">
                D.K.T.E. Society's Textile & Engineering Institute
              </span>
              , Ichalkaranji.
            </p>

            <p>
              I have a background in Computer Science and enjoy building
              practical applications using programming and web development
              technologies. I am interested in improving my problem-solving
              skills and learning new technologies through hands-on projects.
            </p>

            <p>
              Apart from coding, I enjoy sketching and stitching.
              These creative activities help me express ideas and
              pay attention to details.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">4+</span>
                <span className="stat-label">Projects</span>
              </div>

              <div className="stat-item">
                <span className="stat-number">2</span>
                <span className="stat-label">Internships</span>
              </div>

              <div className="stat-item">
                <span className="stat-number">3</span>
                <span className="stat-label">Qualifications</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
