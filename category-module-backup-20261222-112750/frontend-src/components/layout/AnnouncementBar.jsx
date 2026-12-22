import { Truck, Sparkles, ArrowRight } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-[#F7DCD5] text-[#172640] border-b border-[#E8BFB5]">
      <div className="mx-auto flex h-[36px] max-w-[1600px] items-center justify-center px-3">
        <div className="flex items-center justify-center gap-4 text-[9px] font-semibold tracking-[1.5px] sm:gap-8 sm:text-[11px] sm:tracking-[2px]">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Truck size={16} className="text-[#96764E]" />
            <span>FREE SHIPPING</span>
            <span className="hidden text-[#96764E] sm:inline">ON ORDERS ABOVE ₹2,999</span>
          </div>
          <div className="hidden h-5 w-px bg-[#BFA69B] sm:block" />
          <a href="/shop?collection=best-sellers" className="flex items-center gap-2 whitespace-nowrap transition hover:text-[#96764E]">
            <Sparkles size={15} className="text-[#96764E]" />
            <span>EXCLUSIVE COLLECTIONS</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
