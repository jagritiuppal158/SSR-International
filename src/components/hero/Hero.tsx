import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FRAME_COUNT = 41;

export const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile for fallback/performance tuning
    if (window.innerWidth < 768) {
      setIsMobile(true);
    }

    // Preload images
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];
    
    // If mobile, we could load fewer frames or just a static image. 
    // Here we'll still load the sequence but the browser handles the canvas scaling.
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/ezgif-5949a2b170af87b9-jpg/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(imgs);
          setLoaded(true);
        }
      };
      // Fallback if an image fails to load so it doesn't hang indefinitely
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(imgs);
          setLoaded(true);
        }
      };
      imgs.push(img);
    }
  }, []);

  useEffect(() => {
    if (!loaded || !canvasRef.current || images.length === 0) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false }); // Optimize for no transparency
    if (!ctx) return;

    // Use the first valid image's dimensions, fallback to 1080p
    const firstValidImg = images.find(img => img.width > 0);
    canvas.width = firstValidImg ? firstValidImg.width : 1920;
    canvas.height = firstValidImg ? firstValidImg.height : 1080;

    let animationFrameId: number;
    let ticking = false;

    const render = () => {
      if (!containerRef.current) return;
      
      const containerHeight = containerRef.current.clientHeight;
      const scrollableDistance = containerHeight - window.innerHeight;
      
      const offsetTop = containerRef.current.offsetTop;
      const scrollProgress = Math.min(
        Math.max((window.scrollY - offsetTop) / scrollableDistance, 0),
        1
      );
      
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(scrollProgress * FRAME_COUNT)
      );

      const img = images[frameIndex];
      if (img && img.width > 0) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        animationFrameId = window.requestAnimationFrame(() => {
          render();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', render, { passive: true });
    
    // Initial render
    render();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', render);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [loaded, images]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // Fade out text in the first 15% of the scroll
  const opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  return (
    <div ref={containerRef} className="relative h-[300vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-20 text-white">
            <span className="text-sm uppercase tracking-widest animate-pulse opacity-70">
              Loading Experience...
            </span>
          </div>
        )}
        
        <canvas 
          ref={canvasRef}
          className="w-full h-full object-cover opacity-90"
        />

        {/* Gradient overlay to ensure text remains legible */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60 pointer-events-none" />

        <motion.div 
          style={{ opacity, y }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 px-4 text-center pointer-events-none"
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl text-white mb-6 tracking-tight drop-shadow-2xl">
            Bloomluxe
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto font-light drop-shadow-md">
            A symphony of scent. Luxury perfumes crafted for the bold and the beautiful.
          </p>
        </motion.div>

        <motion.div 
          style={{ opacity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 text-white pointer-events-none"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] mb-4 font-medium opacity-80">
            Scroll to explore
          </span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-[1px] h-16 bg-gradient-to-b from-white/80 to-transparent"
          />
        </motion.div>

      </div>
    </div>
  );
};
