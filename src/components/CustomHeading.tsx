"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";

const AnimatedButton = () => {
  const MotionButton = motion(Button);

  return (
    <MotionButton
      className="cursor-pointer flex items-center gap-2 "
      whileHover="hover"
      initial="initial"
    >
      <motion.span
        variants={{
          initial: { x: 0 },
          hover: { x: -20 },
        }}
        transition={{ type: "spring", stiffness: 300, damping:20 }}
      >
        Get started today
      </motion.span>

      <motion.div
        variants={{
          initial: { x: 0 },
          hover: { x: 5 },
        }}
        transition={{ type: "spring", stiffness: 300, damping:20  }}
      >
        <ChevronRight className="w-5 h-5" />
      </motion.div>
    </MotionButton>
  );
};

const CustomHeading = () => {
  const headingStringArray = [
    "AI",
    "Enabled",
    "Online",
    "Lending",
    "Platform",
    "Development",
    "Services",
    "|",
    "Angular",
    "Minds",
  ];
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);
  interface TrailPoint {
  x: number
  y: number
  opacity: number
  id: number
}

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const newParticle = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
    };
    setParticles((prev) => [...prev.slice(-30), newParticle]); // keep last 30 sparkles
  };


  const [trailPoints, setTrailPoints] = useState<TrailPoint[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const trailIdRef = useRef(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })

      // Add new trail point
      const newPoint: TrailPoint = {
        x: e.clientX,
        y: e.clientY,
        opacity: 1,
        id: trailIdRef.current++,
      }

      setTrailPoints((prev) => [...prev, newPoint].slice(-20)) // Keep last 20 points
    }

    // Animate trail points
    const animateTrail = () => {
      setTrailPoints(
        (prev) =>
          prev
            .map((point) => ({
              ...point,
              opacity: point.opacity * 0.95, // Fade out gradually
            }))
            .filter((point) => point.opacity > 0.01), // Remove nearly invisible points
      )
    }

    const intervalId = setInterval(animateTrail, 16) // ~60fps
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      clearInterval(intervalId)
    }
  }, [])


  return (
    <div
      className="w-3/4 flex flex-col gap-20 justify-center items-center mt-7 p-16 relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursorPos({ x: -100, y: -100 })}
    >
      <div>

      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute w-2 h-2 rounded-full bg-red-500 opacity-80 animate-glitter"
          style={{ left: p.x, top: p.y}}
        />
      ))}
      </div>
      <h3 className="font-medium text-4xl perspective inline-flex flex-wrap justify-center gap-x-2">
        {headingStringArray.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="animate-heading"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            {word}
          </span>
        ))}
      </h3>
      <div className="tracking-widest w-3/4 text-center ">
        <div className="animate-letter-spacing">
          Transform your lending business with our AI-powered online lending
          platform development.
        </div>
        <div className="animate-letter-spacing">
          Automate underwriting, reduce risk, increase approvals by 35%.
        </div>
      </div>
      <div>
        <AnimatedButton />
      </div>

      {/* <img src="/images/icon1.png" className="w-10 h-10 absolute top-2 left-2 " />
        <img src="/images/icon2.png" className="w-10 h-10 absolute top-10 left-10" />
        <img src="/images/icon3.png" className="w-10 h-10 absolute bottom-2 right-2" />
        <img src="/images/icon4.png" className="w-10 h-10 absolute bottom-7 left-8" />
        <img src="/images/icon5.png" className="w-10 h-10 absolute top-2 right-2" /> */}
    </div>
  );
};

export default CustomHeading;
