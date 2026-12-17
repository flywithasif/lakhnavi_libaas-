import { Truck, Sparkles, ArrowRight } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-[#111C30] text-[#F8EBDD] border-0">
      <div className="mx-auto flex h-[36px] max-w-[1600px] items-center justify-center px-3">
        <div className="flex items-center justify-center gap-4 text-[9px] font-semibold tracking-[1.5px] sm:gap-8 sm:text-[11px] sm:tracking-[2px]">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Truck size={16} className="text-[#D8BD83]" />
            <span>FREE SHIPPING</span>
            <span className="hidden text-[#D8BD83] sm:inline">ON ORDERS ABOVE ₹2,999</span>
          </div>
          <div className="hidden h-5 w-px bg-white/20 sm:block" />
          <a href="/shop?collection=best-sellers" className="flex items-center gap-2 whitespace-nowrap transition hover:text-[#D8BD83]">
            <Sparkles size={15} className="text-[#D8BD83]" />
            <span>EXCLUSIVE COLLECTIONS</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
