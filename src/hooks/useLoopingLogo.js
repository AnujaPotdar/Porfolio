
import { useEffect } from 'react';

function useLoopingLogo() {
  useEffect(() => {
    const logoContainers = document.querySelectorAll(
      '.navbar-logo-morph'
    );

    const timers = [];

    logoContainers.forEach((container) => {
      const icons = container.querySelectorAll('i');

      if (!icons.length) return;

      let current = 0;

      const cycle = () => {
        icons.forEach((icon) => {
          icon.classList.remove('active', 'exit');
        });

        const previous =
          (current - 1 + icons.length) % icons.length;

        icons[previous].classList.add('exit');
        icons[current].classList.add('active');

        current = (current + 1) % icons.length;

        const timer = setTimeout(cycle, 2500);
        timers.push(timer);
      };

      cycle();
    });

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);
}

export default useLoopingLogo;
