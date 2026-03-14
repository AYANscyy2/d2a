import type { WorkItem } from "./data";

const WorkCard = ({ work }: { work: WorkItem }) => {
  return (
    <a
      href={work.href}
      className="group flex w-full  flex-col gap-4 cursor-pointer"
      aria-label={work.title}
    >
      {/* Thumbnail */}
      <div className="relative rounded-2xl overflow-hidden h-[50vh] md:h-[75vh]">
        {/* Gradient placeholder image */}
        <div
          className={`w-full h-full bg-linear-to-br ${work.bg} transition-transform duration-700 group-hover:scale-105`}
        />

        {/* Explore pill — appears on hover */}
        <div className="absolute inset-0 flex items-end justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-black text-[14px] font-medium tracking-tight shadow-lg">
            Explore
          </span>
        </div>
      </div>

      {/* Meta */}
      <div className="flex flex-col gap-1">
        <p className="text-[16px] font-medium text-[#F1F5F9] tracking-tight">
          <span className="font-bold">{work.title}</span>
          {" – "}
          {work.description}
        </p>
        <p className="text-[13px] text-zinc-500">{work.url}</p>
      </div>
    </a>
  );
};

export default WorkCard;
