import { useEffect, useState } from 'react';
import { useSpring, animated, config } from '@react-spring/web';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
}

export function ParticleEffect() {
  const [particles, setParticles] = useState<Particle[]>([]);
  
  // Single spring animation for all particles
  const spring = useSpring({
    from: { scale: 0, opacity: 1 },
    to: { scale: 1, opacity: 0 },
    config: { ...config.gentle, duration: 2000 },
    loop: true,
    reset: true,
  });

  const generateParticles = () => {
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4'];
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setParticles(newParticles);
  };

  useEffect(() => {
    generateParticles();
    const interval = setInterval(generateParticles, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none">
      {particles.map((particle) => (
        <animated.div
          key={particle.id}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: particle.color,
            left: particle.x,
            top: particle.y,
            transform: spring.scale.to(s => `scale(${s})`),
            opacity: spring.opacity
          }}
        />
      ))}
    </div>
  );
}