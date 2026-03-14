import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

const smoothCubic = CustomEase.create("smoothCubic", "0.33, 1, 0.68, 1");

const SectionHeader = ({ label, color }: { label: string; color: string }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const paragraphRef = useRef<HTMLParagraphElement>(null);

    useGSAP(() => {
        if (!containerRef.current) return;

        const split = new SplitText(containerRef.current, { type: "words,lines" });

        gsap.set(split.lines, { overflow: "hidden" });
        gsap.set(split.words, { yPercent: 110 });
        gsap.set(paragraphRef.current, { y: 20, opacity: 0 });

        const tl = gsap.timeline({
            scrollTrigger: {              // ← ScrollTrigger on the timeline, not the tween
                trigger: containerRef.current,
                start: "top 75%",
            },
        });

        tl.to(split.words, {
            yPercent: 0,
            duration: 1,
            ease: smoothCubic,
            stagger: 0.1,
        })
            .to(paragraphRef.current, {   // ← ref instead of class selector
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "expo.out",
            }, "-=0.4");                  // ← overlap: starts 0.4s before words finish

        return () => split.revert();
    }, { scope: containerRef });

    return (
        <div className="flex flex-col items-start justify-between gap-6 sm:gap-12 mb-12 sm:mb-24">
            <div
                ref={containerRef}
                style={{ color }}
                className="text-[clamp(40px,6vw,100px)] font-semibold tracking-[-0.03em] leading-relaxed"
            >
                {label}
            </div>
            {label === "Our services" && <p
                ref={paragraphRef}
                className={`max-w-[400px]  sm:max-w-lg text-[24px] leading-[1.6] tracking-tight text-[#0B0F19]/70 sm:mb-1`}
            >
                From motion design to AI-powered products — we design and build
                interfaces for the future.
            </p>}
        </div>
    );
};

export default SectionHeader;