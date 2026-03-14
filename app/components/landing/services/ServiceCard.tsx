import type { ServiceItem } from "./data";

const ServiceCard = ({ service }: { service: ServiceItem }) => {
  return (
    <div className=" flex flex-col gap-4">
      {/* Tall image thumbnail */}
      <div className={`w-full h-[45vh] md:h-[65vh] rounded-2xl bg-linear-to-br ${service.color}`} />

      {/* Bullet dot
      <span className="w-2 h-2 rounded-full bg-black inline-block" /> */}

      {/* Text */}
      <div className="flex flex-col gap-2">
        <h3 className="text-[28px] md:text-[26px] font-semibold tracking-tight text-[#0B0F19] leading-snug">
          {service.title}
        </h3>
        <p className="text-[20px] md:text-[16px] font-medium wrap-break-words leading-none md:leading-tight tracking-tight text-[#0B0F19]/50">
          {service.description}
        </p>
      </div>
    </div>
  );
};

export default ServiceCard;
