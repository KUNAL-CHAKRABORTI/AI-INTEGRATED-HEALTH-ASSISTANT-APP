import { useEffect, useState } from 'react';

const SparkleBackground = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate random sparkles
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 20; i++) {
        newParticles.push({
          id: i,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 3}s`,
          animationDuration: `${2 + Math.random() * 2}s`,
          size: 2 + Math.random() * 4,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Glow Orbs */}
      <div 
        className="absolute w-96 h-96 rounded-full blur-3xl opacity-30 animate-pulse"
        style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.4), rgba(236, 72, 153, 0.2))',
          top: '10%',
          left: '10%',
          animation: 'float-orb 8s ease-in-out infinite',
        }}
      />
      <div 
        className="absolute w-80 h-80 rounded-full blur-3xl opacity-25 animate-pulse"
        style={{
          background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.4), rgba(139, 92, 246, 0.2))',
          bottom: '20%',
          right: '15%',
          animation: 'float-orb 10s ease-in-out infinite 2s',
        }}
      />
      <div 
        className="absolute w-64 h-64 rounded-full blur-3xl opacity-20 animate-pulse"
        style={{
          background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.3), rgba(6, 182, 212, 0.2))',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          animation: 'pulse-center 6s ease-in-out infinite',
        }}
      />

      {/* Sparkle Stars */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full animate-sparkle"
          style={{
            left: particle.left,
            top: particle.top,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: 'white',
            boxShadow: `0 0 ${particle.size * 2}px ${particle.size}px rgba(139, 92, 246, 0.6)`,
            animationDelay: particle.animationDelay,
            animationDuration: particle.animationDuration,
          }}
        />
      ))}

      {/* Floating Particles */}
      {particles.slice(0, 8).map((particle) => (
        <div
          key={`float-${particle.id}`}
          className="absolute rounded-full animate-float-particle"
          style={{
            left: particle.left,
            top: particle.top,
            width: '6px',
            height: '6px',
            background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
            animationDelay: `${parseFloat(particle.animationDelay) + 1}s`,
            animationDuration: '6s',
          }}
        />
      ))}

      {/* CSS Animations */}
      <style>{`
        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0);
          }
          10% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.3);
            box-shadow: 0 0 25px 6px rgba(139, 92, 246, 0.8), 0 0 40px 8px rgba(236, 72, 153, 0.4);
          }
          90% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0);
          }
        }

        @keyframes float-orb {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(30px, -30px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.95);
          }
          75% {
            transform: translate(-30px, -20px) scale(1.05);
          }
        }

        @keyframes pulse-center {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.2;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 0.35;
          }
        }

        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.6;
          }
          25% {
            transform: translateY(-20px) rotate(90deg);
            opacity: 1;
          }
          50% {
            transform: translateY(-40px) rotate(180deg);
            opacity: 0.8;
          }
          75% {
            transform: translateY(-20px) rotate(270deg);
            opacity: 1;
          }
        }

        .animate-sparkle {
          animation: sparkle 3s ease-in-out infinite;
        }

        .animate-float-particle {
          animation: float-particle 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SparkleBackground;

