
function Interests() {
  return (
    <section className="interests section" id="interests">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Beyond coding</span>
          <h2 className="section-title">My Interests</h2>
        </div>

        <div className="interests-grid large">
          <div
            className="interest-item"
            data-details="I enjoy developing websites and exploring how design and functionality work together to create useful user experiences."
          >
            <i className="fas fa-laptop-code"></i>
            <span>Web Development</span>
          </div>

          <div
            className="interest-item"
            data-details="I enjoy sketching and drawing. It allows me to express ideas creatively and improve my observation skills."
          >
            <i className="fas fa-pencil-alt"></i>
            <span>Sketching & Drawing</span>
          </div>

          <div
            className="interest-item"
            data-details="I enjoy stitching and working on creative designs. It helps me develop patience and attention to detail."
          >
            <i className="fas fa-cut"></i>
            <span>Stitching</span>
          </div>

          <div
            className="interest-item"
            data-details="I like solving programming problems and improving my logical thinking through coding practice."
          >
            <i className="fas fa-brain"></i>
            <span>Problem Solving</span>
          </div>

          <div
            className="interest-item"
            data-details="I enjoy exploring new technologies and learning by building practical projects."
          >
            <i className="fas fa-book-open"></i>
            <span>Continuous Learning</span>
          </div>

          <div
            className="interest-item"
            data-details="I enjoy creative design activities and finding ways to communicate ideas through visuals."
          >
            <i className="fas fa-palette"></i>
            <span>Creative Design</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Interests;
