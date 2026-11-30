export default function Header() {
  return (
    <header className="w-full h-[69px] bg-[#FFFFFF] relative z-50">
      <div dir="rtl" className="w-full h-full pl-6 pr-4 flex items-center justify-between">
        {/* سمت راست */}
        <div className="flex items-center gap-3">
          <img src="/images/wattpad-logo.svg" alt="logo" style={{ height: "28px", display: "block" }} />
          <span className="text-[14px]font-bold text-black">دسته‌بندی</span>
          <img src="/images/wp-chevron-down.svg" alt="down" style={{ width: "16px", height: "16px", display: "block" }} />
          <div style={{ width: "335px", height: "41px", border: "1px solid #E9E6E6", borderRadius: "10px", display: "flex", alignItems: "center", gap: "8px", padding: "0 16px" }}>
            <img src="/images/search.svg" alt="search" style={{ width: "18px", height: "18px", display: "block", filter: "invert(60%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(92%) contrast(90%)" }} />
            <span className="text-[14px]font-bold text-[#8B8989]">جست‌وجو</span>
          </div>
        </div>
        {/* سمت چپ */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1">
            <span className="text-[14px]font-bold text-black">بنویس</span>
            <img src="/images/wp-chevron-down.svg" alt="down" style={{ width: "16px", height: "16px", display: "block" }} />
          </div>
          <div style={{ width: "112px", height: "37px", background: "#0D6F76", borderRadius: "30px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span className="text-[14px]font-bold text-[#FFFFFF]">دانلود برنامه</span>
          </div>
          <span className="text-[14px]font-bold text-black">ورود</span>
          <span className="text-[14px]font-bold text-black">ثبت‌نام</span>
        </div>
      </div>
    </header>
  );
}