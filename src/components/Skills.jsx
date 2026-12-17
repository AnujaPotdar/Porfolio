
function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">What I'm good at</span>
          <h2 className="section-title">Skills & Technologies</h2>
        </div>

        <div className="skills-grid">
          <div className="skill-category">
            <div className="category-header">
              <i className="fas fa-code"></i>
              <h3>Programming Languages</h3>
            </div>
            <div className="skill-tags">
              <span className="skill-tag">C</span>
              <span className="skill-tag">C++</span>
              <span className="skill-tag">Java</span>
              <span className="skill-tag">Python</span>
              <span className="skill-tag">JavaScript</span>
            </div>
          </div>

          <div className="skill-category">
            <div className="category-header">
              <i className="fas fa-globe"></i>
              <h3>Web Development</h3>
            </div>
            <div className="skill-tags">
              <span className="skill-tag">HTML</span>
              <span className="skill-tag">CSS</span>
              <span className="skill-tag">React.js</span>
              <span className="skill-tag">Bootstrap</span>
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">Express.js</span>
              <span className="skill-tag">React Native</span>
            </div>
          </div>

          <div className="skill-category">
            <div className="category-header">
              <i className="fas fa-database"></i>
              <h3>Databases</h3>
            </div>
            <div className="skill-tags">
              <span className="skill-tag">MongoDB</span>
              <span className="skill-tag">MySQL</span>
              <span className="skill-tag">Firebase</span>
            </div>
          </div>

          <div className="skill-category">
            <div className="category-header">
              <i className="fas fa-server"></i>
              <h3>Java Technologies</h3>
            </div>
            <div className="skill-tags">
              <span className="skill-tag">JSP</span>
              <span className="skill-tag">Servlets</span>
              <span className="skill-tag">JDBC</span>
              <span className="skill-tag">OOPs</span>
            </div>
          </div>

          <div className="skill-category">
            <div className="category-header">
              <i className="fas fa-tools"></i>
              <h3>Tools & Platforms</h3>
            </div>
            <div className="skill-tags">
              <span className="skill-tag">Git</span>
              <span className="skill-tag">GitHub</span>
              <span className="skill-tag">VS Code</span>
              <span className="skill-tag">Cursor</span>
              <span className="skill-tag">Google Antigravity</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
