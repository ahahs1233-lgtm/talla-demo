import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export const FloatingWorld: React.FC = () => {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 18 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 18 });

  const layerSlowX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const layerSlowY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const layerFastX = useTransform(smoothX, [-1, 1], [28, -28]);
  const layerFastY = useTransform(smoothY, [-1, 1], [22, -22]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerX.set(nx);
      pointerY.set(ny);
    };

    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 30));
      const ny = Math.max(-1, Math.min(1, (e.beta - 35) / 30));
      pointerX.set(nx);
      pointerY.set(ny);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('deviceorientation', handleDeviceOrientation, {
      passive: true,
    });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
    };
  }, [pointerX, pointerY]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Organic Soft Gradient Blobs */}
      <div className="absolute -top-28 -right-24 h-[420px] w-[420px] rounded-full bg-[#FF4D8D]/16 blur-3xl animate-blob" />
      <div
        className="absolute top-[38%] -left-32 h-[480px] w-[480px] rounded-full bg-[#3B1FA8]/14 blur-3xl animate-blob"
        style={{ animationDelay: '3s' }}
      />
      <div
        className="absolute -bottom-32 right-[22%] h-[440px] w-[440px] rounded-full bg-[#FFD84D]/25 blur-3xl animate-blob"
        style={{ animationDelay: '6s' }}
      />

      {/* Interactive Parallax Floating 3D Shapes Layer 1 (Slow) */}
      <motion.div
        style={{ x: layerSlowX, y: layerSlowY }}
        className="absolute inset-0"
      >
        {/* 3D Glossy Sphere - Top Left */}
        <div
          className="hidden sm:block absolute top-28 left-[7%] h-14 w-14 rounded-full animate-float-spin shadow-[0_18px_32px_rgba(255,77,141,0.38)]"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, #FFE0EC 0%, #FF4D8D 58%, #A81249 100%)',
          }}
        />

        {/* 3D Star - Middle Right */}
        <div
          className="hidden md:block absolute top-[52%] right-[4%] animate-float-spin"
          style={{ animationDelay: '1.4s' }}
        >
          <svg
            viewBox="0 0 64 64"
            className="h-14 w-14 drop-shadow-[0_14px_22px_rgba(59,31,168,0.3)]"
          >
            <defs>
              <linearGradient id="star3d" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF2A6" />
                <stop offset="55%" stopColor="#FFD84D" />
                <stop offset="100%" stopColor="#E69E00" />
              </linearGradient>
            </defs>
            <path
              d="M32 4L39.5 23.5L60 26L44.5 39.5L49 59.5L32 49L15 59.5L19.5 39.5L4 26L24.5 23.5L32 4Z"
              fill="url(#star3d)"
              stroke="#FFF6E9"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* 3D Shopping Bag - Bottom Left */}
        <div
          className="hidden lg:block absolute bottom-28 left-[6%] animate-float-spin"
          style={{ animationDelay: '2.6s' }}
        >
          <svg
            viewBox="0 0 64 64"
            className="h-16 w-16 drop-shadow-[0_16px_26px_rgba(59,31,168,0.32)]"
          >
            <defs>
              <linearGradient id="bag3d" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7C5CFF" />
                <stop offset="100%" stopColor="#3B1FA8" />
              </linearGradient>
            </defs>
            <path
              d="M22 22V17C22 11.5 26.5 7 32 7C37.5 7 42 11.5 42 17V22"
              fill="none"
              stroke="#FF4D8D"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect
              x="12"
              y="20"
              width="40"
              height="36"
              rx="10"
              fill="url(#bag3d)"
            />
            <circle cx="24" cy="28" r="2.5" fill="#FFD84D" />
            <circle cx="40" cy="28" r="2.5" fill="#FFD84D" />
          </svg>
        </div>
      </motion.div>

      {/* Interactive Parallax Floating 3D Shapes Layer 2 (Faster) */}
      <motion.div
        style={{ x: layerFastX, y: layerFastY }}
        className="absolute inset-0"
      >
        {/* 3D Glossy Heart - Upper Right */}
        <div
          className="hidden sm:block absolute top-36 right-[6%] animate-float-spin"
          style={{ animationDelay: '0.8s' }}
        >
          <svg
            viewBox="0 0 64 64"
            className="h-12 w-12 drop-shadow-[0_14px_24px_rgba(255,77,141,0.4)]"
          >
            <defs>
              <linearGradient id="heart3d" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF9EC2" />
                <stop offset="50%" stopColor="#FF4D8D" />
                <stop offset="100%" stopColor="#C41457" />
              </linearGradient>
            </defs>
            <path
              d="M32 54C32 54 8 39 8 21C8 13.5 14 8 21 8C25.8 8 29.8 10.6 32 14.5C34.2 10.6 38.2 8 43 8C50 8 56 13.5 56 21C56 39 32 54 32 54Z"
              fill="url(#heart3d)"
            />
          </svg>
        </div>

        {/* 3D Price Tag Bubble - Lower Right */}
        <div
          className="hidden lg:block absolute bottom-32 right-[7%] animate-float-spin"
          style={{ animationDelay: '3.4s' }}
        >
          <div className="flex items-center gap-1.5 rounded-full bg-gradient-to-l from-[#FFD84D] to-[#FFE580] px-4 py-2 text-xs font-extrabold text-[#3B1FA8] border-b-4 border-[#D69D00] shadow-[0_14px_26px_rgba(255,216,77,0.45)] rotate-[-8deg]">
            <span>خصم</span>
            <span className="h-2 w-2 rounded-full bg-[#FF4D8D]" />
          </div>
        </div>

        {/* 3D Lemon Sphere - Mid Left */}
        <div
          className="hidden md:block absolute top-[62%] left-[4%] h-10 w-10 rounded-full animate-float-spin shadow-[0_14px_24px_rgba(255,216,77,0.45)]"
          style={{
            animationDelay: '2.1s',
            background:
              'radial-gradient(circle at 30% 28%, #FFF9C4 0%, #FFD84D 62%, #D19700 100%)',
          }}
        />
      </motion.div>
    </div>
  );
};
