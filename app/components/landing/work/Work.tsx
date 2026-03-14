import { useEffect, useRef } from "react";
import SectionHeader from "../../shared/SectionHeader";
import { works } from "./data";
import WorkCard from "./WorkCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)
const Work = () => {


  const containerRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)


  useEffect(() => {
    if (!servicesRef.current) return;
    gsap.set(servicesRef.current, {
      y: 150,
      opacity: 0,
    })
    gsap.to(
      servicesRef.current, {
      y: 0,
      opacity: 1,
      ease: "cubic-bezier(0.25, 1, 0.5, 1)",
      duration: 1,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 40%",

      }
    }
    )

  }, [])
  const leftCol = works.filter((_, i) => i % 2 === 0);
  const rightCol = works.filter((_, i) => i % 2 !== 0);

  return (
    <section id="projects" ref={containerRef} className="bg-[#0B0F19] rounded-t-[60px] px-6 md:px-12 pt-24 min-h-screen pb-24 md:pb-40 flex justify-center">
      {/* Heading */}
      <div>
        <SectionHeader color="#F1F5F9" label="Featured projects" />

        {/* Staggered grid: single column on mobile, two on desktop */}
        <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 h-full gap-12 md:gap-32 items-start">
          {/* Left column */}
          <div className="flex h-full flex-col gap-16">
            {leftCol.map((work) => (
              <WorkCard key={work.id} work={work} />
            ))}
          </div>

          {/* Right column — offset down only on desktop */}
          <div className="flex h-full flex-col gap-16 md:mt-[240px]">
            {rightCol.map((work) => (
              <WorkCard key={work.id} work={work} />
            ))}
          </div>
        </div></div>
    </section>
  );
};

export default Work;
