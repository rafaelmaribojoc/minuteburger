import { useEffect, useRef, useState } from 'react';

const ingredients = [
  "/cheese.png",
  "/tomato.png",
  "/onion.png",
  "/patty.png",
  "/lettuce.png"
];

const SPACING = 4;
const POINTS = ingredients.length * SPACING;

export default function CursorTrail() {
  const mousePos = useRef({ x: -100, y: -100 });
  const trailPos = useRef<{x: number, y: number}[]>(Array(POINTS).fill({ x: -100, y: -100 }));
  const [nodes, setNodes] = useState<{x: number, y: number}[]>([]);
  const isVisible = useRef(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible.current) {
        trailPos.current = Array(POINTS).fill({ x: e.clientX, y: e.clientY });
        isVisible.current = true;
      }
      mousePos.current = { x: e.clientX, y: e.clientY };
    };
    
    // We also want to support touch screens just in case, though mostly for desktop.
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        if (!isVisible.current) {
          trailPos.current = Array(POINTS).fill({ x: e.touches[0].clientX, y: e.touches[0].clientY });
          isVisible.current = true;
        }
        mousePos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    let animationFrameId: number;
    const animate = () => {
      const trail = trailPos.current;
      if (isVisible.current) {
        for (let i = 0; i < trail.length; i++) {
          if (i === 0) {
            const dx = mousePos.current.x - trail[i].x;
            const dy = mousePos.current.y - trail[i].y;
            trail[i] = { x: trail[i].x + dx * 0.25, y: trail[i].y + dy * 0.25 };
          } else {
            const prev = trail[i - 1];
            const dx = prev.x - trail[i].x;
            const dy = prev.y - trail[i].y;
            // The follower points need to catch up smoothly
            trail[i] = { x: trail[i].x + dx * 0.35, y: trail[i].y + dy * 0.35 };
          }
        }
        setNodes([...trail]);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Construct a smooth SVG path
  const pathData = nodes.length > 0 ? nodes.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    return `${acc} L ${pt.x} ${pt.y}`;
  }, "") : "";

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden md:block">
      <svg className="absolute inset-0 w-full h-full opacity-60">
        <path 
            d={pathData} 
            stroke="#FF5F00" 
            strokeWidth="4" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
      </svg>
      {nodes.length > 0 && ingredients.map((src, index) => {
        const nodeIndex = index * SPACING;
        if (nodeIndex >= nodes.length) return null;
        const pos = nodes[nodeIndex];
        return (
          <div
            key={src}
            className="absolute flex items-center justify-center w-8 h-8 bg-brand-white rounded-full drop-shadow-md border-2 border-brand-orange"
            style={{
              left: pos.x,
              top: pos.y,
              transform: `translate(-50%, -50%) rotate(${(pos.x + pos.y) * 0.2}deg)`
            }}
          >
            <img 
              src={src} 
              className="w-5 h-5 object-contain drop-shadow-sm"
              alt="Ingredient node"
            />
          </div>
        );
      })}
    </div>
  );
}
