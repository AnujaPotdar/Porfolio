
function Achievements() {
  return (
    <section className="achievements section" id="achievements">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Milestones</span>
          <h2 className="section-title">Achievements & Experience</h2>
        </div>

        <div className="achievements-grid">

          {/* Achievement 1 */}
          <div className="achievement-card">
            <div className="achievement-icon">
              <i className="fas fa-trophy"></i>
            </div>
            <h3>Drawing Achievements</h3>
            <p>
              Received drawing prizes at state-level and
              institute-level competitions.
            </p>
          </div>

          {/* Achievement 2 */}
          <div className="achievement-card">
            <div className="achievement-icon">
              <i className="fas fa-laptop-code"></i>
            </div>
            <h3>Java Programming Internship</h3>
            <p>
              Completed Java programming internship at
              Sunbeam, Pune, gaining practical exposure
              to Java development.
            </p>
          </div>

          {/* Achievement 3 */}
          <div className="achievement-card">
            <div className="achievement-icon">
              <i className="fas fa-code"></i>
            </div>
            <h3>MERN Stack Internship</h3>
            <p>
              Gained practical experience in full-stack
              web development through a MERN stack internship.
            </p>
          </div>

          {/* Achievement 4 */}
          <div className="achievement-card">
            <div className="achievement-icon">
              <i className="fas fa-users"></i>
            </div>
            <h3>MSAC Technical Volunteer</h3>
            <p>
              Volunteered in organizing technical events
              at college, including Tech Pursuit 2K25.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Achievements;
