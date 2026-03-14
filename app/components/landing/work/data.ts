export interface WorkItem {
  id: number;
  title: string;
  description: string;
  url: string;
  href: string;
  bg: string; // Tailwind gradient classes for placeholder
  accent: string; // text color on card
}

export const works: WorkItem[] = [
  {
    id: 1,
    title: "FinDash",
    description: "Real-time Financial Data Dashboard",
    url: "youragency.com/work/findash/",
    href: "#",
    bg: "from-indigo-500 via-violet-600 to-blue-700",
    accent: "text-white",
  },
  {
    id: 2,
    title: "Aura Commerce",
    description: "Headless Shopify Architecture & Storefront",
    url: "youragency.com/work/auracommerce/",
    href: "#",
    bg: "from-slate-200 via-blue-100 to-sky-200",
    accent: "text-slate-800",
  },
  {
    id: 3,
    title: "Nexus Web3",
    description: "Interactive WebGL Landing Page",
    url: "youragency.com/work/nexusweb3/",
    href: "#",
    bg: "from-emerald-400 via-teal-500 to-cyan-600",
    accent: "text-white",
  },
  {
    id: 4,
    title: "Velocity SaaS",
    description: "Full-Stack Application & Auth Portal",
    url: "youragency.com/work/velocitysaas/",
    href: "#",
    bg: "from-orange-300 via-rose-400 to-pink-500",
    accent: "text-white",
  },

];
