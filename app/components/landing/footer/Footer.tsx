const Footer = () => {
  return (
    <footer className="bg-zinc-950 fixed bottom-0 left-0 w-full -z-10 px-6 md:px-12 lg:px-44 pt-16 pb-12 md:pt-24 md:pb-16 min-h-screen flex flex-col justify-end" id="contacts">
      {/* Top Section: Our Story */}
      <div className="footer-scroll">
        <div className="mb-10 md:mb-16">
          <h2 className="text-[clamp(60px,12vw,160px)] font-semibold leading-[0.95] text-[#e0d9c1] tracking-[-0.04em] mb-8 md:mb-12">
            Our <br /> Story
          </h2>
          <p className="max-w-lg text-[18px] md:text-[20px] text-[#e0d9c1] leading-relaxed font-semibold tracking-tight">
            The story behind Exo Ape is one of <br className="hidden md:block" /> exploration, creativity and curiosity.
          </p>
        </div>

        {/* Divider */}
        <hr className="border-white/10 mb-10 md:mb-12" />

        {/* Columns: 2x2 on mobile, 4 columns on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 items-start">
          {/* Address */}
          <div className="flex flex-col gap-1">
            <p className="text-[14px] md:text-[16px] text-[#e0d9c1] leading-relaxed tracking-tight">
              123 Design Street
            </p>
            <p className="text-[14px] md:text-[16px] text-[#e0d9c1] leading-relaxed tracking-tight">
              Mumbai, 400001
            </p>
            <p className="text-[14px] md:text-[16px] text-[#e0d9c1] leading-relaxed tracking-tight">
              India
            </p>
            <a
              href="mailto:hello@cuberto.com"
              className="text-[14px] md:text-[16px] text-[#e0d9c1] tracking-tight no-underline hover:text-white transition-colors duration-200 mt-1"
            >
              hello@cuberto.com
            </a>
          </div>

          {/* Nav links */}
          <div className="flex flex-col gap-2">
            {["Work", "Services", "Company", "Contact"].map((item) => (
              <a
                key={item}
                href={item === "Work" ? "#projects" : item === "Company" ? "#about" : `#${item.toLowerCase()}`}
                className="text-[14px] md:text-[16px] text-[#e0d9c1] tracking-tight no-underline hover:text-white transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Social links */}
          <div className="flex flex-col gap-2">
            {["Twitter", "LinkedIn", "Instagram", "Github"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-[14px] md:text-[16px] text-[#e0d9c1] tracking-tight no-underline hover:text-white transition-colors duration-200"
              >
                {s}
              </a>
            ))}
          </div>

          {/* Our Story — bottom right (or grid last cell) */}
          <div className="flex flex-col justify-end self-end md:items-end">
            <a
              href="#about"
              className="text-[16px] md:text-[18px] font-semibold text-[#e0d9c1] tracking-tight underline underline-offset-4 hover:text-white transition-colors duration-200"
            >
              Our Story
            </a>
          </div>
        </div>

        {/* Bottom copyright */}
        {/* <div className="mt-16 pt-6 border-t border-white/10 flex items-center justify-between">
        <p className="text-[12px] text-zinc-600 tracking-tight">
          © {new Date().getFullYear()} Cuberto. All rights reserved.
        </p>
        <p className="text-[12px] text-zinc-600 tracking-tight">
          Design & Development — Cuberto
        </p>
      </div> */}
      </div>
    </footer>
  );
};

export default Footer;
