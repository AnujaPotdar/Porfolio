
function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">My recent work</span>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        <div className="projects-grid">

          {/* Project 1 */}
          <div className="project-card featured">
            <div className="project-icon">
              <i className="fas fa-utensils"></i>
            </div>

            <div className="project-content">
              <h3 className="project-title">AteMate – Food Suggestion App</h3>

              <p className="project-description">
                A food suggestion application that provides food
                recommendations based on users' health issues.
                It includes User, Dietitian, and Admin roles.
                Admin verifies dietitian registration before their
                suggestions become available to users. The application
                also includes a chatbot and barcode-based nutrition lookup.
              </p>

              <div className="project-tags">
                <span>React Native</span>
                <span>React.js</span>
                <span>Node.js</span>
                <span>Firebase</span>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <div className="project-icon">
              <i className="fas fa-brain"></i>
            </div>

            <div className="project-content">
              <h3 className="project-title">MindGuard AI</h3>

              <p className="project-description">
                An AI-powered mental health early detection and
                psychological readiness platform. It uses NLP-based
                sentiment analysis and risk scoring, with chatbot
                escalation and counsellor support features.
              </p>

              <div className="project-tags">
                <span>React.js</span>
                <span>FastAPI</span>
                <span>MongoDB</span>
                <span>NLP</span>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="project-card">
            <div className="project-icon">
              <i className="fas fa-heartbeat"></i>
            </div>

            <div className="project-content">
              <h3 className="project-title">Cancer Prediction System</h3>

              <p className="project-description">
                A questionnaire-based prediction system that uses
                Logistic Regression to estimate low, medium, or high
                risk levels. It focuses on collecting answers from
                users rather than analyzing medical images.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>Machine Learning</span>
                <span>Flask</span>
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
              </div>
            </div>
          </div>

          {/* Project 4 */}
          <div className="project-card">
            <div className="project-icon">
              <i className="fas fa-clipboard-list"></i>
            </div>

            <div className="project-content">
              <h3 className="project-title">Quiz Management System</h3>

              <p className="project-description">
                A Java-based web application with separate Admin
                and Student roles. Admins can create and manage quizzes,
                while students can attempt quizzes and receive
                automatically evaluated results.
              </p>

              <div className="project-tags">
                <span>Java</span>
                <span>JSP</span>
                <span>Servlets</span>
                <span>JDBC</span>
                <span>MySQL</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;
