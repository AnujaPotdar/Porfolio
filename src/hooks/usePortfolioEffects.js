
import { useEffect } from 'react';

function usePortfolioEffects() {
  useEffect(() => {
    // 1. Navbar scroll effect
    const navbar = document.querySelector('.navbar');

    // 2. Hero elements
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');

    // 3. Sections and navigation links
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    // 4. Scroll event handler
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Navbar background effect
      if (navbar) {
        navbar.classList.toggle('scrolled', scrollY > 50);
      }

      // Hero parallax effect
      if (
        hero &&
        heroContent &&
        heroVisual &&
        scrollY < window.innerHeight
      ) {
        heroContent.style.transform =
          `translateY(${scrollY * 0.3}px)`;

        heroVisual.style.transform =
          `translateY(${scrollY * 0.2}px)`;

        hero.style.opacity =
          1 - (scrollY / window.innerHeight) * 0.5;
      }

      // Active navigation link
      let currentSection = '';

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;

        if (scrollY >= sectionTop - 200) {
          currentSection = section.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove('active');

        if (link.getAttribute('href') === `#${currentSection}`) {
          link.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    handleScroll();

    // 5. Scroll reveal animations
    const revealElements = document.querySelectorAll(
      '.section-header, .project-card, .skill-category, ' +
      '.achievement-card, .contact-info, .contact-form, ' +
      '.about-content, .about-visual, .interest-item'
    );

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    revealElements.forEach((element, index) => {
      element.classList.add('reveal');

      // Staggered animation for cards
      if (
        element.classList.contains('project-card') ||
        element.classList.contains('skill-category') ||
        element.classList.contains('achievement-card')
      ) {
        element.classList.add('reveal-stagger');
        element.style.setProperty('--delay', (index % 3) + 1);
      }

      observer.observe(element);
    });

    // Cleanup when component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);
}

export default usePortfolioEffects;
