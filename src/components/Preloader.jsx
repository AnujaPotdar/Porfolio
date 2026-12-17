
import { useEffect, useState } from 'react';

function Preloader() {
  const [visible, setVisible] = useState(true);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const elements = 4; // 3 icons + Welcome text
    let current = 0;

    // Start morphing icon sequence
    const showNext = () => {
      if (current < elements) {
        setActiveIndex(current);
        current++;
        setTimeout(showNext, 600);
      }
    };

    showNext();

    // Hide preloader after 2.5 seconds
    const timer = setTimeout(() => {
      const preloader = document.getElementById('preloader');

      if (preloader) {
        preloader.classList.add('fade-out');
      }

      // Start hero entrance after fade-out begins
      setTimeout(() => {
        document.querySelectorAll(
          '.hero-content > *, .hero-visual'
        ).forEach((element, index) => {
          element.classList.add('reveal');

          setTimeout(() => {
            element.classList.add('active');
          }, index * 150);
        });

        // Animate navbar
        document.querySelectorAll(
          '.nav-container > *'
        ).forEach((element, index) => {
          setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
          }, index * 100);
        });

        // Expand background spheres
        document.querySelectorAll(
          '.gradient-sphere'
        ).forEach((sphere) => {
          sphere.style.transition = 'transform 3s ease-out';
          sphere.style.transform = 'scale(1.2)';
        });

        setVisible(false);
      }, 200);
    }, 2500);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="preloader" id="preloader">
      <div className="preloader-content">
        <div className="morphing-icon" id="morphingIcon">
          <i className={`fab fa-java ${activeIndex === 0 ? 'active' : ''}`}></i>

          <i className={`fas fa-laptop-code ${activeIndex === 1 ? 'active' : ''}`}></i>

          <i className={`fas fa-code ${activeIndex === 2 ? 'active' : ''}`}></i>

          <span className={`morphing-text ${activeIndex === 3 ? 'active' : ''}`}>
            Welcome
          </span>
        </div>

        <div className="preloader-traits">
          <span className="trait">CODE</span>
          <span className="trait">CREATE</span>
          <span className="trait">LEARN</span>
        </div>

        <div className="preloader-line"></div>
      </div>
    </div>
  );
}

export default Preloader;
