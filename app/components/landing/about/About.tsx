const About = () => {
  return (
    <section id="about" className="relative bg-[#0B0F19] flex flex-col md:flex-row items-center px-6 md:px-12 min-h-screen py-24 md:py-0">
      {/* Bullet dot */}
      {/* <span className="absolute top-8 left-12 w-2 h-2 rounded-full bg-black" aria-hidden="true" /> */}

      {/* Left — empty (spheres omitted) */}
      {/* Left — empty (spheres omitted) — hidden on mobile to give space to content */}


      {/* Right — content */}
      <div className="flex flex-col gap-6 text-left md:text-left self-start md:self-auto">
        <p className="text-[26px] leading-[1.65] tracking-[-0.01em] text-[#94A3B8]">
          Since 2010, we have been helping our clients find exceptional solutions
          for their businesses, creating memorable websites and digital products
          Cuberto doesn&apos;t do cookie-cutter solutions and we build products
          exactly as they were during the design phase, no short cuts or
          simplifications.
        </p>
        <div className="mt-2">
          <a
            href="#services"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-black text-[15px] font-medium text-black tracking-tight hover:bg-black hover:text-white transition-colors duration-300"
          >
            What we do
          </a>
        </div>
      </div>

      {/* Bottom-right rotating contact badge */}
      <div className="absolute bottom-6 md:bottom-10 right-6 md:right-12 flex items-center justify-center w-20 h-20 md:w-24 md:h-24">
        {/* Rotating text ring */}
        <svg
          className="absolute inset-0 w-full h-full animate-spin-slow"
          viewBox="0 0 96 96"
        >
          <defs>
            <path
              id="circle-path"
              d="M 48,48 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
            />
          </defs>
          <text className="text-[8px] fill-black uppercase tracking-[0.18em]" fontSize="8">
            <textPath href="#circle-path" startOffset="0%">
              contact · contact · contact ·&nbsp;
            </textPath>
          </text>
        </svg>
        {/* Avatar */}
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-amber-200 flex items-center justify-center text-xl md:text-2xl select-none z-10">
          🧔
        </div>
      </div>
    </section>
  );
};

export default About;
