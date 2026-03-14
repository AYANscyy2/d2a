"use client"
import Navbar from "./components/landing/navbar/Navbar";
import Hero from "./components/landing/hero/Hero";
import About from "./components/landing/about/About";
import Work from "./components/landing/work/Work";
import Services from "./components/landing/services/Services";
import Footer from "./components/landing/footer/Footer";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {
  const footerSpacerRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.set(mainRef.current, {
      autoAlpha: 1
    })


    if (!footerRef.current) return;

    gsap.set(".footer-scroll", {
      yPercent: 50,
    })

    gsap.to(
      ".footer-scroll",
      {
        yPercent: 0,
        ease: "none",
        scrollTrigger: {
          trigger: footerSpacerRef.current,
          start: "top bottom",
          end: "bottom bottom",
          markers: true,
          scrub: 1,
        },
      }
    );


    gsap.to(navRef.current, {
      yPercent: 0,
      duration: 1,
      ease: "power3.out",

    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <main ref={mainRef} className="opacity-0">
      {/* Navbar wrapper — overflow-hidden masks the slide-in */}
      <Navbar />

      <div className="relative z-10 bg-white">
        <Hero />
        {/* <About /> */}
        <Work />
        <div ref={servicesRef} className="bg-[#0B0F19] rounded-b-[60px]">
          <Services />
        </div>
      </div>
      <div ref={footerSpacerRef} className="h-screen bg-transparent"></div>
      <div ref={footerRef}>
        <Footer />
      </div>
    </main>
  );
}
