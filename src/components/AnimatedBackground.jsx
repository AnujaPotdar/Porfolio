
import { useEffect, useRef } from 'react';

function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    let dots = [];

    const mouse = {
      x: -1000,
      y: -1000
    };

    // Original animation settings
    const dotSpacing = 45;
    const dotRadius = 1.5;
    const mouseRadius = 180;
    const pushForce = 0.6;
    const ease = 0.04;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrame;

    // Create dots
    const createDots = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width;
      canvas.height = height;

      dots = [];

      const cols = Math.floor(width / dotSpacing) + 2;
      const rows = Math.floor(height / dotSpacing) + 2;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * dotSpacing;
          const y = j * dotSpacing;

          dots.push({
            x,
            y,
            baseX: x,
            baseY: y,
            vx: 0,
            vy: 0
          });
        }
      }
    };

    // Draw and animate dots
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      dots.forEach((dot) => {
        const dx = mouse.x - dot.x;
        const dy = mouse.y - dot.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        // Push dots away from mouse
        if (distance < mouseRadius) {
          const force = (mouseRadius - distance) / mouseRadius;
          const angle = Math.atan2(dy, dx);

          const pushX =
            Math.cos(angle) * force * pushForce * 50;

          const pushY =
            Math.sin(angle) * force * pushForce * 50;

          dot.vx -= pushX;
          dot.vy -= pushY;
        }

        // Return to original position
        dot.vx += (dot.baseX - dot.x) * ease;
        dot.vy += (dot.baseY - dot.y) * ease;

        // Friction
        dot.vx *= 0.9;
        dot.vy *= 0.9;

        dot.x += dot.vx;
        dot.y += dot.vy;

        // Dot appearance
        const opacity =
          0.35 +
          (distance < mouseRadius
            ? (1 - distance / mouseRadius) * 0.55
            : 0);

        const size =
          dotRadius *
          (distance < mouseRadius
            ? 1 + (1 - distance / mouseRadius) * 1.2
            : 1);

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(204, 208, 207, ${opacity})`;
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(animate);
    };

    // Mouse movement
    const handleMouseMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    // Mobile touch movement
    const handleTouchMove = (event) => {
      if (event.touches.length > 0) {
        mouse.x = event.touches[0].clientX;
        mouse.y = event.touches[0].clientY;
      }
    };

    // Reset canvas on resize
    const handleResize = () => {
      createDots();
    };

    createDots();
    animate();

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    window.addEventListener('touchstart', handleTouchMove, {
      passive: true
    });
    window.addEventListener('touchmove', handleTouchMove, {
      passive: true
    });

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="bg-animation">
      <canvas id="dotCanvas" ref={canvasRef}></canvas>

      <div className="gradient-sphere sphere-1"></div>
      <div className="gradient-sphere sphere-2"></div>
      <div className="gradient-sphere sphere-3"></div>
    </div>
  );
}

export default AnimatedBackground;
