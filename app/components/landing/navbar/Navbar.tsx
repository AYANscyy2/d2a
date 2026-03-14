"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Company", href: "#about" },
  { label: "Blog", href: "#blog" },
  { label: "Contacts", href: "#contacts" },
];

const menuLinks = [
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Company", href: "#about" },
  { label: "Contact", href: "#contacts" },
];

const socialLinks = [
  { label: "Behance", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.set(".logo .menu", {
      opacity: 0,
      yPercent: -100,
    })

    gsap.to(".logo .menu", {
      // opacity: 1,
      yPercent: 0,
      duration: 1,
      delay: 2,
      ease: "power3.out",
    })


    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="relative">
      {/* ─── Navbar bar ───────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-transparent">
        <a href="#" className="logo text-[17px] font-semibold text-black tracking-tight no-underline">
          cuberto
        </a>

        {/* Nav links — hidden when scrolled OR on small screens */}
        <ul className={`menu hidden md:flex items-center gap-9 list-none m-0 p-0 transition-all duration-300 ${scrolled ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
          {navLinks.map((link) => (
            <li key={link.label} className="group">
              <a href={link.href} className="text-[15px] font-normal text-black tracking-tight no-underline  transition-opacity duration-200">
                {link.label}
              </a>
              <div className="w-0 h-px group-hover:w-full transition-all duration-600 origin-left  group-hover:bg-black" />
            </li>
          ))}
        </ul>

        {/* Menu button — visible when scrolled OR on small screens */}
        <button
          onClick={() => setMenuOpen(true)}
          className={`flex cursor-pointer items-center gap-2 text-[15px] font-medium text-black tracking-tight transition-all duration-300 absolute right-6 md:right-12 ${scrolled || window.innerWidth < 768 ? "opacity-100 pointer-events-auto" : "md:opacity-0 md:pointer-events-none"}`}
          aria-label="Open menu"
        >
          Menu
          <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
            <line y1="1" x2="20" y2="1" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
            <line y1="7" x2="20" y2="7" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
            <line y1="13" x2="20" y2="13" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      {/* ─── Fullscreen menu overlay ───────────────────── */}
      <div
        className={`fixed inset-0 z-100 bg-zinc-950 flex flex-col transition-transform duration-1500 ease-[cubic-bezier(0.76,0,0.24,1)] ${menuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 md:px-12 py-5">
          <a href="/" onClick={closeMenu} className="text-[17px] font-semibold text-white tracking-tight no-underline">
            cuberto
          </a>
          <button
            onClick={closeMenu}
            className="flex cursor-pointer items-center gap-2 text-[15px] font-medium text-white tracking-tight hover:opacity-60 transition-opacity"
            aria-label="Close menu"
          >
            Close
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <line x1="1" y1="1" x2="15" y2="15" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="15" y1="1" x2="1" y2="15" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex flex-1 items-center justify-start md:ml-48 px-6 md:px-12">
          {/* Large nav links */}
          <div className="flex flex-col gap-2 items-start text-left">
            {menuLinks.map((link, i) => (
              <div key={link.label} className="group">
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="text-[clamp(52px,7vw,90px)] group-hover:text-white transition-all duration-500 flex justify-start font-bold text-white/60 tracking-[-0.03em] leading-tight no-underline"
                  style={{ transitionDelay: menuOpen ? `${i * 60}ms` : "0ms" }}
                >
                  {link.label}
                </a>
                <div className="w-0 h-px group-hover:w-full transition-all duration-1000 origin-left  group-hover:bg-white" />
                <div className="w-full h-px bg-white/10  group-hover:hidden" />
              </div>
            ))}

            {/* Social links */}
            {/* <div className="flex flex-col gap-1 mt-6">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} className="text-[14px] text-zinc-400 no-underline hover:text-white transition-colors duration-200 tracking-tight">
                  {s.label}
                </a>
              ))}
            </div> */}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between px-6 md:px-12 py-6 border-t border-white/10">
          <span className="text-[13px] text-zinc-400 tracking-tight">Play Reel</span>
          <span className="text-[13px] text-zinc-400 tracking-tight">Our Story</span>
          <span className="text-[13px] text-zinc-400 tracking-tight">Now Hiring!</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
