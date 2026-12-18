import { useEffect, useState } from 'react';
import atemateProject from './assets/atemate-project.png';
import quizmateProject from './assets/quizmate-project.png';
import mediscanProject from './assets/mediscan-project.png';
const baseUrl = import.meta.env.BASE_URL;
const aboutPortrait = `${baseUrl}anuja-cutout.svg`;
const resumeUrl = `${baseUrl}resume.pdf`;

const navItems = [
  ['hero', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
];

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="topbar">
      <a className="brand" href="#hero">ANUJA<span>.</span></a>
      <nav className={open ? 'navlinks open' : 'navlinks'} aria-label="Primary navigation">
        {navItems.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="resume-link" href={resumeUrl} target="_blank"><i className="fa-solid fa-arrow-up-right-from-square" /> Resume</a>
      <button className="menu-button" type="button" aria-label="Toggle menu" onClick={() => setOpen(!open)}><span /><span /></button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero reference-section" id="hero">
      <div className="hero-word" aria-hidden="true">
        <div className="hero-word-track">
          <span>PORTFOLIO</span>
          <span>PORTFOLIO</span>
        </div>
      </div>
      <div className="hero-copy">
        <p>Hi I'm</p>
        <h1>Anuja</h1>
        <h2>Potdar</h2>
        <div className="hero-description">Computer Science student passionate about software development, Java programming and building responsive full-stack applications.</div>
        <div className="hero-actions">
          <a href={resumeUrl} target="_blank"><i className="fa-solid fa-arrow-up-right-from-square" /> View Resume</a>
          <a href="#projects"><i className="fa-solid fa-briefcase" /> View Projects</a>
        </div>
      </div>
      <div className="hero-photo"><img src={aboutPortrait} alt="Anuja Sudhakar Potdar" /></div>
      <div className="hero-role"><span>Software Developer</span><strong>Full Stack Developer</strong></div>
      
    </section>
  );
}

function About() {
  return (
    <section className="about reference-section" id="about">
      <div className="about-main">
        <h2>About<br /><span>Me.</span></h2>
        <div className="about-copy">
          <h3>About Me</h3>
          <p>Hi! I'm Anuja Sudhakar Potdar, a Computer Science Engineering student with a passion for software development and building meaningful digital solutions.</p>
          <p>I enjoy transforming ideas into practical applications through programming, problem-solving, and modern web technologies. I have experience working with Java, React.js, JavaScript, Node.js, and databases, along with hands-on experience developing academic and personal projects.</p>
          <p>I have also explored Machine Learning and AI through academic projects, which has helped me understand how technology can solve real-world problems.</p>
          <p>I believe in continuous learning, improving my technical skills, and taking on challenges that help me grow as a developer. Beyond coding, I enjoy sketching and stitching, which allow me to express my creativity.</p>
        </div>
        <p className="languages-title"><i className="fa-solid fa-language" /> Languages I speak</p>
        <div className="language-row"><span>English</span><span>Hindi</span><span>Marathi</span></div>
      </div>
    </section>
  );
}

function Skills() {
  const groups = [
    ['fa-code', 'Programming Languages', ['Java', 'Python', 'C', 'C++', 'C#', 'JavaScript']],
    ['fa-globe', 'Web Development', ['HTML', 'CSS', 'React', 'Node.js', 'JSP', 'Servlet', 'Bootstrap']],
    ['fa-database', 'Databases', ['MySQL', 'Firebase', 'MongoDB', 'JDBC']],
    ['fa-cloud', 'Cloud Platforms', ['Google Cloud', 'Firebase']],
    ['fa-wand-magic-sparkles', 'UI / UX & Design', ['Figma', 'Canva']],
    ['fa-code-branch', 'Version Control', ['Git', 'GitHub']],
  ];
  return (
    <section className="skills reference-section" id="skills">
      <p className="section-kicker">// Expertise</p>
      <h2 className="section-title">Skills &amp; Technologies</h2>
      <div className="skills-grid">{groups.map(([icon, title, items]) => <article key={title}><h3><i className={`fa-solid ${icon}`} /> {title}</h3><div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
    </section>
  );
}

function Projects() {
  const [previewProject, setPreviewProject] = useState(null);

  return (
    <section className="projects reference-section" id="projects">
      <p className="section-kicker">// Creative Works</p>
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {[
          {
            name: 'AteMate – Food Suggestion App',
            description: 'A health-condition-based food suggestion application that connects users with verified dietitians and provides personalized food recommendations.',
            stack: ['React Native', 'React.js', 'Node.js', 'Firebase'],
            github: 'https://github.com/kamalsharma1009/Atemate',
            image: atemateProject,
          },
          {
            name: 'MediScanAI - Cancer Prediction System',
            description: 'A machine learning-based web application that predicts cancer risk levels (Low, Medium, High) using questionnaire-based user inputs.',
            stack: ['Python', 'Flask', 'Scikit-learn', 'Logistic Regression', 'HTML', 'CSS', 'JavaScript'],
            github: 'https://github.com/AnujaPotdar/MediScanAI-Cancer-Prediction-System',
            image: mediscanProject,
          },
          {
            name: 'Quiz Management System',
            description: 'A Java-based web application that enables admins to create and manage quizzes while allowing students to attempt quizzes with automatic evaluation.',
            stack: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'Apache Tomcat'],
            github: 'https://github.com/vrunda-16/InternshipQuizMS',
            image: quizmateProject,
          },
        ].map((project, index) => (
          <article
            className="project-card"
            key={project.name}
            role="button"
            tabIndex={0}
            onClick={() => setPreviewProject(project)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setPreviewProject(project);
              }
            }}
          >
            <img className="project-card-image" src={project.image} alt={`${project.name} landing page`} />
            <div className="project-number">0{index + 1}</div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
            <a href={project.github} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}><i className="fa-brands fa-github" /> View on GitHub</a>
          </article>
        ))}
      </div>
      <a className="view-more-projects" href="https://github.com/AnujaPotdar?tab=repositories" target="_blank" rel="noreferrer">
        View More
      </a>
      {previewProject && (
        <div className="project-preview" role="dialog" aria-modal="true" aria-label={`${previewProject.name} preview`} onClick={() => setPreviewProject(null)}>
          <button className="project-preview-close" type="button" aria-label="Close preview" onClick={() => setPreviewProject(null)}><i className="fa-solid fa-xmark" /></button>
          <img src={previewProject.image} alt={`${previewProject.name} full project page`} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </section>
  );
}

function Experience() {
  return (
    <section className="experience reference-section" id="experience">
      <p className="section-kicker">// Professional Journey</p>
      <h2 className="section-title">Experience</h2>
      <div className="experience-grid">
        <article className="experience-card experience-card-one" onAnimationEnd={(event) => event.currentTarget.classList.add('experience-arrived')}>
          <span className="experience-number">01</span>
          <p className="experience-meta">Infoyashonand Technology Pvt. Ltd. | Web Developer Intern</p>
          <h3>Web Developer Intern</h3>
          <p>Currently working as a Web Developer Intern, contributing to real-world projects by developing and enhancing web applications, implementing user-friendly interfaces, and gaining hands-on experience with modern web technologies and industry practices.</p>
        </article>
        <article className="experience-card experience-card-two" onAnimationEnd={(event) => event.currentTarget.classList.add('experience-arrived')}>
          <span className="experience-number">02</span>
          <p className="experience-meta">Sunbeam Infotech, Pune | Jan 2026</p>
          <h3>Java Intern</h3>
          <p>Built and optimized a Quiz Management System using Java (JSP, Servlets, JDBC, MySQL), enabling automated quiz execution and efficient result processing.</p>
        </article>
        <article className="experience-card experience-card-three" onAnimationEnd={(event) => event.currentTarget.classList.add('experience-arrived')}>
          <span className="experience-number">03</span>
          <p className="experience-meta">ITNium Infotech, Sangli | May-June 2023</p>
          <h3>Intern</h3>
          <p>Developed a Student Management System using React.js and Node.js to manage student data and streamline administrative processes.</p>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setFormStatus('sending');

    try {
      const response = await fetch('https://formspree.io/f/xrpkldvd', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error('Unable to send message');
      form.reset();
      setFormStatus('sent');
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <section className="contact reference-section" id="contact">
      <p className="section-kicker">// Let's collaborate</p>
      <h2>Get In Touch</h2>
      <div className="contact-grid">
        <div className="contact-copy">
          <h3>Let's start a conversation</h3>
          <p>I'm open to internship, full-time positions and collaborative projects. Whether you have a project idea or just want to say hello, drop me a message.</p>
          <div className="contact-detail"><i className="fa-solid fa-envelope" /><div><small>Email Me</small><strong>anujapotdar40@gmail.com</strong></div></div>
          <div className="contact-detail"><i className="fa-solid fa-mobile-screen-button" /><div><small>Mobile</small><strong>7588952348</strong></div></div>
          <div className="contact-detail"><i className="fa-solid fa-location-dot" /><div><small>Location</small><strong>India</strong></div></div>
          <div className="contact-socials" aria-label="Social links">
            <a href="https://github.com/AnujaPotdar" target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fa-brands fa-github" /></a>
            <a href="https://www.instagram.com/anu.ja21" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
            <a href="https://www.linkedin.com/in/anuja-potdar-00869632a/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" /></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row"><input name="name" placeholder="Your Name" required /><input name="email" type="email" placeholder="Your Email" required /></div>
          <textarea name="message" placeholder="Your Message" required />
          <button type="submit" disabled={formStatus === 'sending'}>
            {formStatus === 'sending' ? 'Sending...' : formStatus === 'sent' ? 'Message Sent' : formStatus === 'error' ? 'Try Again' : 'Send Message'}
          </button>
          {formStatus === 'error' && <p className="form-status error">Message could not be sent. Please try again.</p>}
        </form>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    document.body.classList.add('reference-theme');

    const revealTargets = document.querySelectorAll(
      '.section-title, .section-kicker, .about-copy, .languages-title, .language-row, .strength-grid article, .skills-grid article, .project-card, .milestones article, .passion-list article, .contact-grid'
    );
    revealTargets.forEach((target) => target.classList.add('reveal-ready'));

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    revealTargets.forEach((target) => revealObserver.observe(target));

    const experienceSection = document.querySelector('.experience');
    const experienceObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        experienceSection?.classList.add('is-visible');
        experienceObserver.unobserve(experienceSection);
      }
    }, { threshold: 0.12 });
    if (experienceSection) experienceObserver.observe(experienceSection);

    const handleSectionLink = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', hash);

      const arrivingTargets = target.querySelectorAll(
        '.section-title, .section-kicker, .about-copy, .languages-title, .language-row, .skills-grid article, .project-card, .experience-card, .milestones article, .passion-list article, .contact-grid'
      );
      arrivingTargets.forEach((element) => element.classList.remove('nav-arrive'));
      void target.offsetWidth;
      arrivingTargets.forEach((element, index) => {
        element.style.setProperty('--arrive-delay', `${Math.min(index * 55, 330)}ms`);
        window.setTimeout(() => element.classList.add('nav-arrive'), 180);
      });
    };
    document.addEventListener('click', handleSectionLink);

    const hero = document.querySelector('.hero');
    const handlePointerMove = (event) => {
      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      hero.style.setProperty('--hero-x', `${x * 10}px`);
      hero.style.setProperty('--hero-y', `${y * 7}px`);
    };
    const resetPointer = () => {
      if (!hero) return;
      hero.style.setProperty('--hero-x', '0px');
      hero.style.setProperty('--hero-y', '0px');
    };
    hero?.addEventListener('pointermove', handlePointerMove);
    hero?.addEventListener('pointerleave', resetPointer);

    return () => {
      document.removeEventListener('click', handleSectionLink);
      revealObserver.disconnect();
      experienceObserver.disconnect();
      hero?.removeEventListener('pointermove', handlePointerMove);
      hero?.removeEventListener('pointerleave', resetPointer);
    };
  }, []);
  return (
    <>
      <div className="ambient-background" aria-hidden="true">
        <span className="ambient-orb ambient-orb-one" />
        <span className="ambient-orb ambient-orb-two" />
        <span className="ambient-grid" />
      </div>
      <Navbar />
      <main>
        <Hero /><About /><Skills /><Projects /><Experience /><Contact />
      </main>
      <button className="palette-button" type="button" aria-label="Theme settings"><i className="fa-solid fa-palette" /></button>
    </>
  );
}
