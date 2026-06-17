import { useEffect, useRef, useState } from 'react';

const POINTS_COUNT = 40;

export default function InteractiveCheeseDrip() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [path1, setPath1] = useState('');
  const [path2, setPath2] = useState('');

  const points = useRef<{y: number, vy: number, targetY: number, baseX: number, baseY: number}[]>([]);

  useEffect(() => {
    const pts = [];
    for (let i = 0; i <= POINTS_COUNT; i++) {
        const ratio = i / POINTS_COUNT;
        const baseX = ratio * 1000;
        // Complex wave for organic cheese drip feel
        const wave = Math.sin(ratio * Math.PI * 14) * 0.6 + Math.cos(ratio * Math.PI * 5) * 0.4;
        const baseY = 25 + wave * 15;
        pts.push({
            baseX,
            baseY,
            y: baseY,
            vy: 0,
            targetY: baseY,
        });
    }
    points.current = pts;
  }, []);

  useEffect(() => {
    let animId: number;
    let mouseX = -1000;
    let mouseY = -1000;
    
    const handleMouseMove = (e: MouseEvent) => {
        if (!svgRef.current) return;
        const rect = svgRef.current.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width) * 1000;
        mouseY = ((e.clientY - rect.top) / rect.height) * 150;
    };
    
    const handleTouchMove = (e: TouchEvent) => {
        if (!svgRef.current || e.touches.length === 0) return;
        const rect = svgRef.current.getBoundingClientRect();
        mouseX = ((e.touches[0].clientX - rect.left) / rect.width) * 1000;
        mouseY = ((e.touches[0].clientY - rect.top) / rect.height) * 150;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    
    const spring = 0.08;
    const friction = 0.78;
    const pullRadius = 150; // ViewBox units

    const tick = () => {
        const pts = points.current;
        if (!pts || pts.length === 0) {
            animId = requestAnimationFrame(tick);
            return;
        }

        for (let i = 0; i < pts.length; i++) {
            const p = pts[i];
            
            const dx = p.baseX - mouseX;
            let influenceY = 0;
            
            if (Math.abs(dx) < pullRadius && mouseY > p.baseY) {
                const force = Math.pow(1 - Math.abs(dx) / pullRadius, 1.5);
                
                let stretch = mouseY - p.baseY;
                const maxStretch = 80; // Tear limit
                
                // Viscous snapping effect when stretched too far
                if (stretch < maxStretch) {
                  influenceY = stretch * force;
                } else {
                  influenceY = 0; // snaps back purely
                }
            }
            
            p.targetY = p.baseY + influenceY;
            
            const dy = p.targetY - p.y;
            p.vy += dy * spring;
            p.vy *= friction;
            p.y += p.vy;
            
            if (p.y < Math.min(p.baseY - 15, 0)) {
                p.y = Math.min(p.baseY - 15, 0);
            }
        }
        
        const makePath = (padding: number) => {
            let d = `M 0 0 L 0 ${pts[0].y + padding} `;
            for (let i = 0; i < pts.length - 1; i++) {
                const curr = pts[i];
                const next = pts[i+1];
                const midX = (curr.baseX + next.baseX) / 2;
                const midY = (curr.y + next.y) / 2 + padding;
                d += `Q ${curr.baseX} ${curr.y + padding} ${midX} ${midY} `;
            }
            const last = pts[pts.length - 1];
            d += `L ${last.baseX} ${last.y + padding} L 1000 0 Z`;
            return d;
        };

        setPath1(makePath(15));
        setPath2(makePath(0));

        animId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('touchmove', handleTouchMove);
        cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full z-10 pointer-events-none h-16 sm:h-24 md:h-32">
        {/* Darker cheese / Shadow layer */}
        <svg ref={svgRef} className="absolute top-0 left-0 w-full h-[250%] opacity-90 drop-shadow-md text-brand-orange" viewBox="0 0 1000 150" preserveAspectRatio="none" fill="currentColor">
            <path d={path1} />
        </svg>
        {/* Main yellow cheese layer */}
        <svg className="absolute top-0 left-0 w-full h-[250%] drop-shadow-sm text-brand-yellow" viewBox="0 0 1000 150" preserveAspectRatio="none" fill="currentColor">
            <path d={path2} />
        </svg>
    </div>
  );
}
