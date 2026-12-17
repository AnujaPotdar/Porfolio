
function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Get in touch</span>
          <h2 className="section-title">Let's Connect</h2>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's work together!</h3>
            <p>
              I'm always interested in learning, collaborating,
              and exploring new opportunities in software development.
              Feel free to connect with me.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <h4>Email</h4>
                  <p>your-email@example.com</p>
                </div>
              </div>

              <div className="contact-item">
                <i className="fab fa-github"></i>
                <div>
                  <h4>GitHub</h4>
                  <p>Add your GitHub profile link</p>
                </div>
              </div>

              <div className="contact-item">
                <i className="fab fa-linkedin"></i>
                <div>
                  <h4>LinkedIn</h4>
                  <p>Add your LinkedIn profile link</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <form>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="text"
                  placeholder="Subject"
                  required
                />
              </div>

              <div className="form-group">
                <textarea
                  placeholder="Your Message"
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
