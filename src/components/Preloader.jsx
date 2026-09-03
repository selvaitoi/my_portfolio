import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';


const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [flash, setFlash] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    // Flash sequence
    const t1 = setTimeout(() => setFlash(true), 400);
    const t2 = setTimeout(() => setFlash(false), 500);
    const t3 = setTimeout(() => setFlash(true), 700);
    const t4 = setTimeout(() => setFlash(false), 780);
    const t5 = setTimeout(() => setIsLoading(false), 1800);

    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout);
  }, []);

  // Canvas thunder wave
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Skip the RAF loop entirely under reduced motion.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animId;
    let tick = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Multiple wave layers
      const waves = [
        { color: 'rgba(250,204,21,0.15)', speed: 0.04, amp: 60, freq: 0.008, yOffset: 0 },
        { color: 'rgba(250,204,21,0.08)', speed: 0.06, amp: 40, freq: 0.012, yOffset: 20 },
        { color: 'rgba(255,255,255,0.05)', speed: 0.03, amp: 80, freq: 0.006, yOffset: -20 },
      ];

      waves.forEach(({ color, speed, amp, freq, yOffset }) => {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        const cy = canvas.height / 2 + yOffset;
        ctx.moveTo(0, cy);
        for (let x = 0; x < canvas.width; x++) {
          const y = cy + Math.sin(x * freq + tick * speed) * amp;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      // Electric sparks
      if (tick % 8 === 0) {
        const sx = Math.random() * canvas.width;
        const sy = canvas.height / 2 + (Math.random() - 0.5) * 100;
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(250,204,21,0.9)';
        ctx.lineWidth = 1;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#facc15';
        for (let i = 0; i < 4; i++) {
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + (Math.random() - 0.5) * 60, sy + (Math.random() - 0.5) * 60);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      tick++;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 w-full h-[100dvh] z-[100000] flex items-center justify-center overflow-hidden"
          style={{ background: '#09090b' }}
        >
          {/* Flash overlay */}
          <AnimatePresence>
            {flash && (
              <motion.div
                key="flash"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.05 }}
                className="absolute inset-0 z-10"
                style={{ background: 'rgba(250,204,21,0.18)' }}
              />
            )}
          </AnimatePresence>

          {/* Thunder wave canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ zIndex: 1 }}
          />

          {/* Radial glow behind text */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 500,
              height: 500,
              background: 'radial-gradient(circle, rgba(250,204,21,0.12) 0%, transparent 70%)',
              zIndex: 2,
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />


          {/* Spinner loader — 3 orbiting dots */}
          <div className="relative z-10 flex flex-col items-center gap-8">
            <div className="relative w-20 h-20">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="absolute w-3 h-3 rounded-full bg-[#facc15]"
                  style={{
                    top: '50%',
                    left: '50%',
                    marginTop: -6,
                    marginLeft: -6,
                  }}
                  animate={{
                    x: [0, Math.cos((i * 2 * Math.PI) / 3) * 32, 0, Math.cos((i * 2 * Math.PI) / 3 + Math.PI) * 32, 0],
                    y: [0, Math.sin((i * 2 * Math.PI) / 3) * 32, 0, Math.sin((i * 2 * Math.PI) / 3 + Math.PI) * 32, 0],
                    scale: [1, 0.5, 1, 0.5, 1],
                    opacity: [1, 0.4, 1, 0.4, 1],
                  }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    delay: i * 0.18,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
