import React from "react";

const data = [
  { year: "2019", value: 43 },
  { year: "2020", value: 54 },
  { year: "2021", value: 71 },
  { year: "2022", value: 92 },
  { year: "2023", value: 119 },
  { year: "2024F", value: 153 },
  { year: "2025F", value: 194 },
  { year: "2026F", value: 243 },
  { year: "2027F", value: 301 },
];

const MAX = 301;
const BAR_AREA = 270;

const MarketChart = () => {
  return (
    <div className="flex flex-col justify-end mb-6">
      <div className="relative h-[360px]">
        {/* CAGR dotted frame */}
        <div
          className="absolute top-[14px] bottom-[70px] border-l-2 border-t-2 border-dotted border-neutral-400 rounded-tl-3xl"
          style={{ left: "calc(100% / 18)", right: "calc(100% / 18)" }}
        >
          <span className="absolute -left-[5px] -bottom-1 h-2 w-2 rounded-full bg-black" />
          <span className="absolute -right-1 -top-[5px] h-2 w-2 rounded-full bg-black" />
          <span className="absolute left-1/2 -top-[14px] -translate-x-1/2 bg-neutral-900 text-white text-[11px] font-bold rounded-full px-4 py-1.5 whitespace-nowrap">
            26,7% CAGR
          </span>
        </div>

        {/* Bars */}
        <div className="absolute bottom-0 inset-x-0 h-[310px] grid grid-cols-9">
          {data.map((d) => (
            <div key={d.year} className="flex flex-col items-center justify-end">
              <span className="text-[10px] font-semibold text-neutral-800 mb-2">
                {d.value}
              </span>
              <div
                className="w-3.5 rounded-full bg-neutral-900"
                style={{ height: `${(d.value / MAX) * BAR_AREA}px` }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* X axis */}
      <div className="border-t border-neutral-300 grid grid-cols-9 pt-3">
        {data.map((d) => (
          <span
            key={d.year}
            className="text-center text-[10px] font-semibold text-neutral-700"
          >
            {d.year}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarketChart;