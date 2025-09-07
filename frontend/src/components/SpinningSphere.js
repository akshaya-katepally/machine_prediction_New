import React, { useEffect, useRef } from 'react';
import lottie from 'lottie-web';
import animationData from '../assets/rotatingSphere.json';

const SpinningSphere = () => {
  const containerRef = useRef(null);
  const animRef = useRef(null);
  const lastScrollY = useRef(window.scrollY);
  const frame = useRef(0);

  useEffect(() => {
    // Load animation with manual control
    animRef.current = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop: false,
      autoplay: false,
      animationData: animationData,
    });

    animRef.current.goToAndStop(0, true);

    return () => {
      animRef.current?.destroy();
    };
  }, []);

  useEffect(() => {
    const totalFrames = animationData.op;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const direction = currentScrollY > lastScrollY.current ? 1 : -1;

      // Update frame on scroll
      frame.current = Math.max(0, Math.min(totalFrames, frame.current + direction * 2));
      animRef.current.goToAndStop(frame.current, true);

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: -50,
        right: '-55vw', // Push half of it off-screen
        width: '110vw',
        height: '110vh',
        overflow: 'hidden',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    >
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
};

export default SpinningSphere;
