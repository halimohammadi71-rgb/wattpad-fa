export default function Header() {
  return (
    <header className="w-full bg-[#FFFFFF] relative z-50 h-[59px] md:h-[69px]" style={{ display: "flex", alignItems: "center" }}>
      <div dir="rtl" className="w-full flex items-center justify-between gap-2 px-4 md:pl-8 md:pr-4 py-1 md:py-2" style={{ boxSizing: "border-box" }}>
        {/* سمت راست */}
        <div className="flex items-center gap-3" style={{ minWidth: 0 }}>
          <img src="/images/wattpad-logo.svg" alt="logo" style={{ height: "28px", display: "block", flexShrink: 0 }} />
          <span className="hidden md:inline text-[14px] font-bold text-black">دسته‌بندی</span>
          <img src="/images/wp-chevron-down.svg" alt="down" className="hidden md:block" style={{ width: "16px", height: "16px" }} />
          <div className="hidden md:flex" style={{ width: "335px", height: "41px", border: "1px solid #E9E6E6", borderRadius: "999px", alignItems: "center", gap: "8px", padding: "0 16px" }}>
            <img src="/images/search.svg" alt="search" style={{ width: "18px", height: "18px", display: "block", filter: "invert(60%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(92%) contrast(90%)" }} />
            <span className="text-[14px] font-bold text-[#8B8989]">جست‌وجو</span>
          </div>
        </div>
        {/* سمت چپ */}
        <div className="flex items-center gap-3 md:gap-6" style={{ flexShrink: 0 }}>
          <div className="hidden md:flex items-center gap-1">
            <span className="text-[14px] font-bold text-black">بنویس</span>
            <img src="/images/wp-chevron-down.svg" alt="down" style={{ width: "16px", height: "16px", display: "block" }} />
          </div>
          <div className="hidden md:flex" style={{ width: "112px", height: "37px", background: "#0D6F76", borderRadius: "30px", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span className="text-[14px] font-bold text-[#FFFFFF]">دانلود برنامه</span>
          </div>
          <span className="hidden md:inline text-[14px] font-bold text-black">ورود</span>
          <span className="hidden md:inline text-[14px] font-bold text-black">ثبت‌نام</span>
          {/* فقط موبایل */}
          <img src="/images/search-mobile.svg" alt="search" className="block md:hidden" style={{ width: "24px", height: "24px", flexShrink: 0 }} />
          <div className="flex md:hidden" style={{ width: "68px", height: "36px", background: "#000000", borderRadius: "30px", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span className="text-[14px] font-bold text-[#FFFFFF]">ورود</span>
          </div>
        </div>
      </div>
    </header>
  );
}