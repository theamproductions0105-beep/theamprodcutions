"use client"
import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const VideoCard = ({ url, index }) => {
  const videoRef = useRef(null);
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center", "end start"]
  });

  // Smooth scaling and 3D rotation
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-8, 0, 8]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) videoRef.current?.play().catch(() => {});
        else videoRef.current?.pause();
      },
      { threshold: 0.6 }
    );
    if (videoRef.current) observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={cardRef} className="h-[90vh] w-full flex items-center justify-center perspective-1000">
      <motion.div 
        style={{ scale, opacity, rotateY: rotate }} 
        className="relative w-[75vw] md:w-[320px] aspect-[9/16] group"
      >
        {/* Glassmorphism Frame */}
        <div className="absolute inset-0 p-1 bg-white/10 backdrop-blur-md rounded-[2.5rem] border border-white/20 shadow-2xl overflow-hidden">
          <video
            ref={videoRef}
            src={url}
            className="w-full h-full object-cover rounded-[2.2rem]"
            loop
            muted
            playsInline
          />
        </div>
        
        {/* Subtle reflection overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 to-transparent rounded-[2.5rem]" />
      </motion.div>
    </div>
  );
};

export default VideoCard;