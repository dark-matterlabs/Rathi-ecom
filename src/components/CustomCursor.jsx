import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const ringShapeRef = useRef(null);
  
  // Track previous coordinates for velocity calculations
  const lastMouse = useRef({ x: 0, y: 0 });
  const isHovering = useRef(false);

  useEffect(() => {
    // Disable custom cursor on touch/mobile devices
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    const ringShape = ringShapeRef.current;

    if (!dot || !ring || !ringShape) return;

    // Set initial centered states
    gsap.set(dot, { xPercent: -50, yPercent: -50 });
    gsap.set(ring, { xPercent: -50, yPercent: -50 });
    gsap.set(ringShape, { scaleX: 1, scaleY: 1, rotate: 0 });

    // Center dot follows mouse instantly with slight smooth lag
    const xToDot = gsap.quickTo(dot, "x", { duration: 0.06, ease: "power3.out" });
    const yToDot = gsap.quickTo(dot, "y", { duration: 0.06, ease: "power3.out" });

    // Outer ring container follows mouse with more pronounced spring lag
    const xToRing = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const yToRing = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

    // Create a floating zari gold particle/sparkle
    const createSparkle = (x, y) => {
      const sparkle = document.createElement("div");
      sparkle.className = "cursor-sparkle";
      sparkle.style.position = "fixed";
      sparkle.style.left = `${x}px`;
      sparkle.style.top = `${y}px`;
      sparkle.style.width = `${Math.random() * 4 + 2}px`;
      sparkle.style.height = sparkle.style.width;
      sparkle.style.backgroundColor = "var(--gold-light)";
      sparkle.style.borderRadius = "50%";
      sparkle.style.pointerEvents = "none";
      sparkle.style.zIndex = "9996";
      sparkle.style.boxShadow = "0 0 6px var(--gold)";
      document.body.appendChild(sparkle);

      // Float upwards/sideways and fade out
      gsap.to(sparkle, {
        x: (Math.random() - 0.5) * 35,
        y: (Math.random() - 0.5) * 20 - 25, // drift upwards
        scale: 0,
        opacity: 0,
        duration: Math.random() * 0.5 + 0.3,
        ease: "power2.out",
        onComplete: () => sparkle.remove()
      });
    };

    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      xToDot(x);
      yToDot(y);
      xToRing(x);
      yToRing(y);

      // Compute velocity
      const dx = x - lastMouse.current.x;
      const dy = y - lastMouse.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      lastMouse.current = { x, y };

      // Velocity-based stretching (only when not hovering interactive elements)
      if (!isHovering.current) {
        const angle = Math.atan2(dy, dx);
        const stretch = Math.min(distance * 0.025, 0.65); // Cap the stretch amount

        gsap.to(ringShape, {
          rotate: angle * (180 / Math.PI), // convert to degrees
          scaleX: 1 + stretch,
          scaleY: 1 - stretch * 0.35,
          duration: 0.15,
          overwrite: "auto"
        });

        // Spawn gold stardust sparkles when moving fast
        if (distance > 6 && Math.random() < 0.35) {
          createSparkle(x, y);
        }
      }
    };

    // Reacting to clickables
    const handleMouseEnterInteractive = () => {
      isHovering.current = true;
      gsap.to(dot, { 
        scale: 0, 
        duration: 0.2 
      });
      gsap.to(ringShape, { 
        scaleX: 1.5, 
        scaleY: 1.5,
        rotate: 0,
        borderColor: "var(--gold-light)", 
        backgroundColor: "rgba(212, 175, 55, 0.12)", 
        boxShadow: "0 0 20px rgba(212, 175, 55, 0.4)",
        duration: 0.25,
        overwrite: "auto"
      });
    };

    const handleMouseLeaveInteractive = () => {
      isHovering.current = false;
      gsap.to(dot, { 
        scale: 1, 
        duration: 0.2 
      });
      gsap.to(ringShape, { 
        scaleX: 1, 
        scaleY: 1,
        borderColor: "var(--gold)", 
        backgroundColor: "transparent", 
        boxShadow: "0 0 8px rgba(212, 175, 55, 0.15)",
        duration: 0.25,
        overwrite: "auto"
      });
    };

    // Gold sparkle particle explosion burst on click
    const handleMouseClick = (e) => {
      const numParticles = 9;
      for (let i = 0; i < numParticles; i++) {
        const sparkle = document.createElement("div");
        sparkle.className = "cursor-sparkle-burst";
        sparkle.style.position = "fixed";
        sparkle.style.left = `${e.clientX}px`;
        sparkle.style.top = `${e.clientY}px`;
        sparkle.style.width = `${Math.random() * 5 + 3}px`;
        sparkle.style.height = sparkle.style.width;
        sparkle.style.backgroundColor = "var(--gold-light)";
        sparkle.style.borderRadius = "50%";
        sparkle.style.pointerEvents = "none";
        sparkle.style.zIndex = "9997";
        sparkle.style.boxShadow = "0 0 8px var(--gold-light)";
        document.body.appendChild(sparkle);

        // Radial physics burst angle
        const angleRad = (i / numParticles) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
        const speed = Math.random() * 35 + 25;

        gsap.to(sparkle, {
          x: Math.cos(angleRad) * speed,
          y: Math.sin(angleRad) * speed,
          scale: 0,
          opacity: 0,
          duration: Math.random() * 0.45 + 0.35,
          ease: "power2.out",
          onComplete: () => sparkle.remove()
        });
      }
    };

    // Fade cursor out when mouse leaves viewport, fade in when enters
    const handleMouseLeaveWindow = () => {
      gsap.to([dot, ring], { opacity: 0, scale: 0, duration: 0.2 });
    };

    const handleMouseEnterWindow = () => {
      gsap.to([dot, ring], { opacity: 1, scale: 1, duration: 0.2 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleMouseClick);
    document.addEventListener("mouseleave", handleMouseLeaveWindow);
    document.addEventListener("mouseenter", handleMouseEnterWindow);

    // Apply interactive hover animations
    const addHoverListeners = () => {
      const interactives = document.querySelectorAll(
        "a, button, input, select, textarea, [role='button'], .glass-card, .fan-card, .fan-arrow-btn, .product-card"
      );
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnterInteractive);
        el.removeEventListener("mouseleave", handleMouseLeaveInteractive);
        el.addEventListener("mouseenter", handleMouseEnterInteractive);
        el.addEventListener("mouseleave", handleMouseLeaveInteractive);
      });
    };

    // Watch for DOM shifts (e.g. pagination or page routing changes)
    const observer = new MutationObserver(() => {
      addHoverListeners();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    
    addHoverListeners();

    // Hide native cursor site-wide
    document.body.style.cursor = "none";
    const style = document.createElement("style");
    style.id = "custom-cursor-styles";
    style.innerHTML = `
      body, html, a, button, input, select, textarea, [role='button'], .glass-card, .fan-card, .fan-arrow-btn, .product-card {
        cursor: none !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleMouseClick);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
      document.removeEventListener("mouseenter", handleMouseEnterWindow);
      observer.disconnect();
      document.body.style.cursor = "auto";
      const styleEl = document.getElementById("custom-cursor-styles");
      if (styleEl) styleEl.remove();
    };
  }, []);

  return (
    <>
      {/* Dynamic follower ring container (for positioning) */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "32px",
          height: "32px",
          pointerEvents: "none",
          zIndex: 9998,
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        {/* Stretching shape inside the container */}
        <div
          ref={ringShapeRef}
          style={{
            width: "100%",
            height: "100%",
            border: "1px solid var(--gold)",
            borderRadius: "50%",
            boxShadow: "0 0 8px rgba(212, 175, 55, 0.15)",
            transition: "background-color 0.25s, border-color 0.25s, box-shadow 0.25s"
          }}
        />
      </div>
      
      {/* Solid center dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "6px",
          height: "6px",
          backgroundColor: "var(--gold)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          boxShadow: "0 0 5px rgba(212, 175, 55, 0.5)"
        }}
      />
    </>
  );
};

export default CustomCursor;
