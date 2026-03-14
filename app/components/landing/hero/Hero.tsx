"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

const Hero = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    if (!headingRef.current || !subRef.current) return;

    // Split both heading and subtitle by words
    const splitH1 = new SplitText(headingRef.current, { type: "words,lines", });
    const splitSub = new SplitText(subRef.current, { type: "words" });

    // expo.out: accelerates fast, then glides very gently to rest — silky premium feel
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    gsap.set(splitH1.lines, { overflow: "hidden" });
    gsap.set(splitH1.words, { yPercent: 110 });
    gsap.set(subRef.current, { opacity: 0, y: 24 });

    // H1: each word slides up from behind the line mask
    tl.to(splitH1.words, {
      yPercent: 0,
      opacity: 1,
      duration: 2,
      stagger: 0.2,
    });

    // Subtitle fades + rises with a slightly softer expo
    tl.to(
      subRef.current,
      {
        y: 0,
        opacity: 1,
        duration: 1.4,
        ease: "expo.out",
      },
      0.7
    );
  }, { scope: headingRef });

  return (
    <section className="relative flex flex-col items-center justify-center px-6 md:px-12 pt-32 pb-32 bg-white min-h-screen overflow-hidden">
      {/* <span className="absolute top-8 left-12 w-2 h-2 rounded-full bg-black" aria-hidden="true" /> */}
      <div className="text-center ">
        <h1
          ref={headingRef}
          className="text-[clamp(52px,7vw,80px)] max-w-5xl font-bold leading-[1.3] tracking-[-0.03em] text-[#0B0F19] mb-7"
        >
          Engineering high-performance
          digital experiences.
        </h1>
        <p
          ref={subRef}
          className="text-[17px] max-w-3xl font-normal leading-[1.65] tracking-[-0.01em] text-[#3a3a3a]"
        >
          We are a full-stack development partner specializing in modern web architecture, seamless interactions, and scalable code.
        </p>
      </div>
    </section>
  );
};

export default Hero;
