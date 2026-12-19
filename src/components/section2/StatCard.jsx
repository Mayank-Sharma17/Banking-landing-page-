import React from "react";
import { ArrowUpRight } from "lucide-react";

const notch = {
  WebkitMask:
    "radial-gradient(circle 48px at calc(100% - 38px) 38px, transparent 47px, #000 48px)",
  mask: "radial-gradient(circle 48px at calc(100% - 38px) 38px, transparent 47px, #000 48px)",
};

const StatCard = ({ bg, text, value, desc }) => {
  return (
    <div className="group relative w-[290px] h-[262px] cursor-pointer">
      <div
        className={`absolute inset-0 rounded-[28px] ${bg} ${text} p-8 flex flex-col justify-end`}
        style={notch}
      >
        <h3 className="text-5xl font-bold tracking-tight mb-3">{value}</h3>
        <p className="text-lg leading-snug opacity-90">{desc}</p>
      </div>

      <div className="absolute top-0 right-0 h-[76px] w-[76px] rounded-full border border-black bg-white flex items-center justify-center transition-colors group-hover:bg-black group-hover:text-white">
        <ArrowUpRight size={30} strokeWidth={2} />
      </div>
    </div>
  );
};

export default StatCard;