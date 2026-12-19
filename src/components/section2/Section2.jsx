import React from "react";
import { Sparkles } from "lucide-react";
import StatCard from "./StatCard";
import MarketChart from "./MarketChart";
import Navbar from "../section1/Navbar";

const Section2 = () => {
  return (
    <div className="h-screen w-full flex flex-col">
      <Navbar title="Market Trends"/>
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-12 px-18">
        {/* LEFT */}
        <div className="p-6">
          <h1 className="text-5xl font-bold leading-[1.15] tracking-tight text-neutral-900">
            E-com market is expected
            <br />
            to exceed{" "}
            <span className="bg-[#c8f55a] rounded-full px-2.5 py-0.5 inline-block">
              $300B
            </span>{" "}
            in 2027
          </h1>

          <div className="mt-8 flex gap-4 items-start">
            <Sparkles size={22} className="text-blue-500 mt-1 shrink-0" />
            <p className="text-neutral-700 text-base leading-relaxed max-w-[340px]">
              In india MSME contribution to eTailing sales is expected to grow
              between 60-70% annually to reach USD50Bn by FY 2027
            </p>
          </div>

          <div className="mt-14 flex flex-wrap gap-6">
            <StatCard
              bg="bg-[#4a6cff]"
              text="text-white"
              value="26,7%"
              desc="Expected annual growth of eCom market size"
            />
            <StatCard
              bg="bg-[#c8f55a]"
              text="text-black"
              value="25%"
              desc="E-com share of the organized retail in 2020"
            />
          </div>
        </div>

        {/* RIGHT */}
        <MarketChart />
      </div>
    </div>
  );
};

export default Section2;