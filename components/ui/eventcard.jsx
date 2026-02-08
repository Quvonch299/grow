import { ArrowRight } from "lucide-react";

export default function EventCard() {
  return (
    <div className="w-[628px] h-[191px] max-w-[700px] bg-[#C9F7C5] rounded-[8px] px-8 py-6 flex items-center justify-between">
      
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-center leading-none">
          <span className="font-medium text-[48px] leading-[120%] tracking-[0px] [font-variant:small-caps] text-[#1E212C]">
            25
          </span>
          <span className="font-medium text-[16px] leading-[100%] tracking-[2px] uppercase text-[#1E212C] ">
            Sep
          </span>
        </div>
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="font-medium text-[16px] leading-[100%] tracking-[2px] uppercase text-[#1E212C]/70">
              Next Events
            </span>
            <span className="w-8 h-[1px] bg-[#1E212C]/40" />
          </div>

          <h3 className=" font-bold text-[28px] leading-[150%] tracking-[0px] text-[#1E212C]">
            Weekly cleaning program
          </h3>
        </div>
      </div>
      <button className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-sm hover:scale-105 transition">
        <ArrowRight className="w-6 h-6 text-[#1E212C]" />
      </button>

    </div>
  );
}
