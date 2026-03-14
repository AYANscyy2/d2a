import { useEffect, useRef } from "react";
import SectionHeader from "../../shared/SectionHeader";
import { services } from "./data";
import ServiceCard from "./ServiceCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)
const Services = () => {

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
  const leftCol = services.filter((_, i) => i % 2 === 0);
  const rightCol = services.filter((_, i) => i % 2 !== 0);

  return (
    <section ref={containerRef} className="bg-white rounded-t-[60px] px-6 md:px-12 pt-24 pb-24 md:pb-40 flex justify-center min-h-screen" id="services">
      {/* Header row */}
      <div className="max-w-5xl">
        <SectionHeader label="Our services" color="#0B0F19" />

        <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-32 -mt-48 items-start">
          <div className="flex flex-col gap-20 md:mt-[200px]">
            {leftCol.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          {/* Right column — offset down on desktop only */}
          <div className="flex flex-col gap-20 ">
            {rightCol.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div></div>
    </section>
  );
};

export default Services;
