"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ==============================
      // 1️⃣ Headline Intro Animation
      // ==============================
      gsap.from(".headline span", {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.out"
      });

      // ==============================
      // 2️⃣ Stats Animation
      // ==============================
      gsap.from(".stat", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        delay: 0.6,
        ease: "power3.out"
      });

      // ==============================
      // 3️⃣ Scroll Based Image Movement
      // ==============================
      gsap.to(imageRef.current, {
        x: 400,
        rotate: 10,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex flex-col justify-center items-center bg-black text-white overflow-hidden"
    >
      {/* Headline */}
      <h1 className="headline text-5xl md:text-7xl font-bold tracking-[0.5em] text-center mb-8">
        {"WELCOMEITZFIZZ".split("").map((letter, index) => (
          <span key={index} className="inline-block">
            {letter}
          </span>
        ))}
      </h1>

      {/* Stats */}
      <div className="flex gap-12 text-center">
        <div className="stat">
          <p className="text-4xl font-bold">95%</p>
          <p className="text-sm tracking-widest">Customer Satisfaction</p>
        </div>
        <div className="stat">
          <p className="text-4xl font-bold">120%</p>
          <p className="text-sm tracking-widest">Growth Rate</p>
        </div>
        <div className="stat">
          <p className="text-4xl font-bold">80%</p>
          <p className="text-sm tracking-widest">Efficiency Boost</p>
        </div>
      </div>

      {/* Main Visual */}
      <img
        ref={imageRef}
        src="/blue-butterfly.png"
        alt="Car"
        className="absolute bottom-10 left-0 w-96 md:w-screen"
      />
    </section>
  );
}