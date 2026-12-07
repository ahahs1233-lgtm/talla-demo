import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FlyingItem } from '../types';

interface FlyToCartOverlayProps {
  items: FlyingItem[];
}

export const FlyToCartOverlay: React.FC<FlyToCartOverlayProps> = ({ items }) => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{
              position: 'fixed',
              left: item.startX,
              top: item.startY,
              width: 90,
              height: 112,
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            animate={{
              left: item.targetX,
              top: item.targetY,
              width: 32,
              height: 32,
              opacity: [1, 1, 0.2],
              scale: [1, 0.75, 0.25],
              rotate: 18,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden rounded-[18px] border-2 border-[#FFD84D] shadow-[0_18px_36px_rgba(255,77,141,0.55)]"
          >
            <img
              src={item.image}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
