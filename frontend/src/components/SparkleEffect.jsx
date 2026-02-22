import { useEffect, useRef } from 'react';

function SparkleEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 150;

    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
        this.opacity = Math.random();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = Math.random() * 4 + 2; // Increased size
        this.speedY = Math.random() * 1 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random();
        this.fadeSpeed = Math.random() * 0.02 + 0.01;
        this.growing = Math.random() > 0.5;
        // Mix of white and black particles - make black particles more visible
        this.color = Math.random() > 0.5 ? 'white' : 'gray';
        // Sparkle effect
        this.twinkle = Math.random() * Math.PI * 2;
        this.twinkleSpeed = Math.random() * 0.05 + 0.02;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.twinkle += this.twinkleSpeed;

        // Fade in and out
        if (this.growing) {
          this.opacity += this.fadeSpeed;
          if (this.opacity >= 1) {
            this.growing = false;
          }
        } else {
          this.opacity -= this.fadeSpeed;
          if (this.opacity <= 0) {
            this.growing = true;
          }
        }

        // Reset if out of bounds
        if (this.y > canvas.height || this.x < 0 || this.x > canvas.width) {
          this.reset();
        }
      }

      draw() {
        const twinkleOpacity = this.opacity * (0.5 + Math.sin(this.twinkle) * 0.5);
        
        // Draw main particle
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color === 'white' 
          ? `rgba(255, 255, 255, ${twinkleOpacity * 0.9})`
          : `rgba(80, 80, 80, ${twinkleOpacity * 0.7})`;
        ctx.fill();

        // Draw sparkle effect (cross shape)
        if (twinkleOpacity > 0.7) {
          ctx.strokeStyle = this.color === 'white'
            ? `rgba(255, 255, 255, ${twinkleOpacity * 0.8})`
            : `rgba(0, 0, 0, ${twinkleOpacity * 0.4})`;
          ctx.lineWidth = 1;
          
          // Horizontal line
          ctx.beginPath();
          ctx.moveTo(this.x - this.size * 2, this.y);
          ctx.lineTo(this.x + this.size * 2, this.y);
          ctx.stroke();
          
          // Vertical line
          ctx.beginPath();
          ctx.moveTo(this.x, this.y - this.size * 2);
          ctx.lineTo(this.x, this.y + this.size * 2);
          ctx.stroke();
        }
      }
    }

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 10
      }}
    />
  );
}

export default SparkleEffect;
