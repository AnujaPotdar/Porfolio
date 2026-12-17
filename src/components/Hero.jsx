
import { useEffect, useState } from 'react';

function Hero() {
  const phrases = [
    'Computer Science Student',
    'Java Developer',
    'Full Stack Developer',
    'Problem Solver'
  ];

  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];

    let delay = deleting ? 50 : 100;

    if (!deleting && text === currentPhrase) {
      delay = 2000;
    } else if (deleting && text === '') {
      delay = 500;
    }

    const timer = setTimeout(() => {
      if (!deleting && text === currentPhrase) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else if (deleting) {
        setText(currentPhrase.substring(0, text.length - 1));
      } else {
        setText(currentPhrase.substring(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, phraseIndex]);

  return (
    <section className="hero" id="hero">

      <div className="hero-content">

        <div className="hero-badge">
          <span className="badge-dot"></span>
          Available for opportunities
        </div>

        <h1 className="hero-title">
          <span className="greeting">Hi, I'm</span>
          <span className="name">Anuja Potdar</span>
        </h1>

        <p className="hero-subtitle">
          <span className="typewriter">{text}</span>
          <span className="cursor">|</span>
        </p>

        <p className="hero-description">
          I'm a Computer Science Engineering student passionate
          about software development, problem-solving, and building
          useful applications. I enjoy learning new technologies
          and turning ideas into practical solutions.
        </p>

        <div className="currently-working">
          <span className="working-label">
            Currently Working On
          </span>

          <div className="working-items">
            <span className="working-item">Full Stack Development</span>
            <span className="working-item">Java Programming</span>
          </div>
        </div>

        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary btn-lg">
            <span>View My Work</span>
            <i className="fas fa-arrow-right"></i>
          </a>

          <a href="#contact" className="btn btn-glass btn-lg">
            <span>Get In Touch</span>
          </a>

          <a href="/resume.pdf" className="btn btn-resume btn-lg" download>
            <i className="fas fa-download"></i>
            <span>Resume</span>
          </a>
        </div>

      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll Down</span>
      </div>

    </section>
  );
}

export default Hero;
