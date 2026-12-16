import { useEffect } from 'react';
import particlesConfig from '../config/particles.json';

function cleanupParticles() {
  if (Array.isArray(window.pJSDom)) {
    for (const instance of window.pJSDom) {
      if (instance?.pJS?.fn?.vendors?.destroypJS) {
        instance.pJS.fn.vendors.destroypJS();
      }
    }
  }
  window.pJSDom = [];

  const container = document.getElementById('particles-js');
  if (container) {
    container.innerHTML = '';
  }
}

/**
 * Fullscreen interactive particles.js background mounted once at the app root.
 */
export default function ParticlesBackground() {
  useEffect(() => {
    if (typeof window.particlesJS !== 'function') {
      console.error(
        'ERROR - particles.js library not loaded (check ./particles.js script tag)'
      );
      return undefined;
    }

    cleanupParticles();
    // particles.js mutates its config object in place, so pass a fresh clone.
    window.particlesJS('particles-js', structuredClone(particlesConfig));

    return () => {
      cleanupParticles();
    };
  }, []);

  return <div id="particles-js" className="background-image" aria-hidden="true" />;
}
