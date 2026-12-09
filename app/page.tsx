import Header from "./components/Header";
export default function Home() {
  return (
    <main className="w-full m-0 p-0">
   {/* بخش ۱: Header - 1440x69 - #FFFFFF */}
<Header />

{/* بخش ۲: Hero - 1440x1060 - #FCECD9 */}
<section className="w-full bg-[#FCECD9] relative overflow-hidden">
  <div dir="rtl" className="max-w-[1440px] mx-auto px-6 md:pl-6 md:pr-20 flex flex-col md:flex-row md:items-start items-center pt-10 md:pt-32 h-auto md:h-[1060px]">
    {/* متن هیرو - موبایل راست‌چین */}
    <div className="w-full md:w-[600px] flex flex-col items-start gap-4 md:gap-5 relative z-20 text-right">
      <h1 className="text-[32px] md:text-[52px] leading-[1.6] md:leading-[1.4] font-black text-black text-right">
        داستانت را
        <br />
        بنویس، دنیایت را
        <br />
        پیدا کن
      </h1>
      <p className="text-[16px] md:text-[20px] font-normal text-[#000000] mt-2 md:mt-4 mb-2 md:mb-4 w-full max-w-[340px] md:w-[400px] md:max-w-none leading-[2.2] md:leading-[2.4] text-right">
        هر داستانی خواننده‌اش را پیدا می‌کند، داستان تو هم خواننده‌اش را همین‌جا پیدا می‌کند.
      </p>
      <a href="/story" className="w-full max-w-[340px] md:w-[232px] md:max-w-none h-[56px] md:h-[65px] bg-[#000000] rounded-[45px] flex items-center justify-center cursor-pointer" style={{ textDecoration: "none" }}>
        <span className="text-[18px] text-[#FFFFFF]">شروع کنید</span>
      </a>
      <p className="w-full max-w-[340px] md:w-[232px] md:max-w-none text-[14px] md:text-[16px] text-black text-center whitespace-nowrap font-bold" style={{ marginTop: "2px", marginBottom: "4px" }}>
        قبلاً حساب کاربری دارید؟ <span className="underline cursor-pointer">وارد شوید</span>
      </p>
      {/* دانلود فقط موبایل - کنار هم */}
      <div dir="rtl" className="flex md:hidden flex-row w-full max-w-[300px] self-center gap-5" style={{ marginTop: "16px" }}>
        <a href="#" className="flex-1 h-[48px] flex items-center justify-center gap-2" style={{ background: "#000000", borderRadius: "5px", border: "1px solid #AFADAD", textDecoration: "none" }}>
          <span className="text-[11px] font-normal text-[#FFFFFF] whitespace-nowrap">دریافت از</span>
          <img src="/images/Cafebazaar-Logo 1.svg" alt="bazaar" style={{ height: "28px", width: "auto", display: "block" }} />
        </a>
        <a href="#" className="flex-1 h-[48px] flex items-center justify-center gap-1" style={{ background: "#000000", borderRadius: "5px", border: "1px solid #AFADAD", textDecoration: "none" }}>
          <span className="text-[11px] font-normal text-[#FFFFFF] whitespace-nowrap">دریافت از</span>
          <span className="text-[15px] font-bold text-[#FFFFFF] whitespace-nowrap">گوگل‌پلی</span>
          <img src="/images/google-play.png" alt="play" style={{ height: "26px", width: "auto", display: "block" }} />
        </a>
      </div>
    </div>
    {/* عکس فقط موبایل - زیر متن + 2 باکس */}
<div className="md:hidden relative mt-8 mx-auto" style={{ direction: "ltr", overflow: "visible", width: "calc(100% + 48px)", maxWidth: "500px", marginTop: "15px", marginBottom: "110px" }}>
 <img src="/images/Home-Secondary.png" alt="home secondary" style={{ width: "100%", height: "auto", display: "block", transform: "scaleX(-1) scale(1.5)", transformOrigin: "top center" }} />
  {/* باکس بالایی موبایل - وسط‌چین */}
  <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: "12%", width: "230px", background: "#FFFFFF", borderRadius: "12px", zIndex: 20, boxShadow: "0 10px 30px rgba(0,0,0,0.12)", padding: "8px 10px" }}>
    <div dir="rtl" className="w-full h-full flex items-start justify-between">
      <div className="flex items-start gap-2">
        <img src="/images/profile-card-1.png" alt="profile" className="w-[28px] h-[28px] rounded-full object-cover block" />
        <div className="flex flex-col gap-1 mt-[2px]">
          <span className="text-[11px] font-bold text-black">رویای خیس</span>
          <span className="text-[11px] text-[#000000] leading-[1.6]">از شوخی و مزاح تا جدایی تو دو پاراگراف؟</span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 mt-[4px] ml-[4px]">
        <img src="/images/heart-3510.svg" alt="heart" className="w-[16px] h-[16px] block" />
        <span className="text-[11px] font-normal text-black">113</span>
      </div>
    </div>
  </div>
  {/* باکس پایینی موبایل - وسط‌چین */}
  <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: "52%", width: "230px", background: "#FFFFFF", borderRadius: "12px", zIndex: 20, boxShadow: "0 10px 30px rgba(0,0,0,0.12)", padding: "8px 10px" }}>
    <div dir="rtl" className="w-full h-full flex items-start justify-between">
      <div className="flex items-start gap-2">
        <img src="/images/profile-card-2.png" alt="profile" className="w-[28px] h-[28px] rounded-full object-cover block" />
        <div className="flex flex-col gap-1 mt-[2px]">
          <span className="text-[11px] font-bold text-black">فصل بی‌پایان</span>
          <span className="text-[11px] text-[#000000]">چی تو واتپد؟ (من عاشقشم)</span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 mt-[4px] ml-[4px]">
        <img src="/images/heart-3510.svg" alt="heart" className="w-[16px] h-[16px] block" />
        <span className="text-[11px] font-normal text-black">95</span>
      </div>
    </div>
  </div>
</div>
</div>

  {/* عکس + باکس‌ها فقط دسکتاپ */}
  <img src="/images/Home-Secondary.png" alt="home secondary" className="hidden md:block" style={{ width: "52%", maxWidth: "850px", height: "auto", position: "absolute", left: 0, top: "30%", transform: "translateY(-50%) scaleX(-1)", zIndex: 10 }} />
  <div className="hidden md:block" style={{ width: "327px", height: "102px", background: "#FFFFFF", borderRadius: "16px", position: "absolute", left: "220px", top: "22%", zIndex: 20, boxShadow: "0 10px 30px rgba(0,0,0,0.12)", padding: "12px 14px" }}>
    <div dir="rtl" className="w-full h-full flex items-start justify-between">
      <div className="flex items-start gap-2">
        <img src="/images/profile-card-1.png" alt="profile" className="w-[36px] h-[36px] rounded-full object-cover block" />
        <div className="flex flex-col gap-2 mt-[6px]">
          <span className="text-[13px] font-bold text-black">رویای خیس</span>
          <span className="text-[12px] text-[#000000] leading-[1.6]">از شوخی و مزاح تا جدایی<br />تو دو پاراگراف؟</span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 mt-[25px] ml-[6px]">
        <img src="/images/heart-3510.svg" alt="heart" className="w-[18px] h-[18px] block" />
        <span className="text-[12px] font-normal text-black">113</span>
      </div>
    </div>
  </div>
  <div className="hidden md:block" style={{ width: "329px", height: "87px", background: "#FFFFFF", borderRadius: "18px", position: "absolute", left: "90px", top: "33%", zIndex: 20, boxShadow: "0 10px 30px rgba(0,0,0,0.12)", padding: "12px 14px" }}>
    <div dir="rtl" className="w-full h-full flex items-start justify-between">
      <div className="flex items-start gap-2">
        <img src="/images/profile-card-2.png" alt="profile" className="w-[36px] h-[36px] rounded-full object-cover block" />
        <div className="flex flex-col gap-2 mt-[3px]">
          <span className="text-[13px] font-bold text-black">فصل بی‌پایان</span>
          <span className="text-[12px] text-[#000000]">چی تو واتپد؟ (من عاشقشم)</span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 mt-[18px] ml-[6px]">
        <img src="/images/heart-3510.svg" alt="heart" className="w-[18px] h-[18px] block" />
        <span className="text-[12px] font-normal text-black">95</span>
      </div>
    </div>
  </div>

  {/* اسلایدر - گوشی اسکرول افقی، دسکتاپ وسط‌چین */}
  <div className="relative md:absolute left-0 right-0 z-30 flex flex-col items-center gap-[14px] mt-[100px] md:mt-0 md:bottom-[60px] pb-4 md:pb-0">
    <div dir="rtl" className="w-full md:w-[1281px] md:max-w-[90%] flex justify-start px-4 md:px-2" style={{ boxSizing: "border-box", paddingRight: "8px" }}>
      <span className="text-[20px] md:text-[32px] font-bold text-black">پرطرفدارها</span>
    </div>
    <div dir="rtl" className="w-full md:w-auto flex flex-row justify-start md:justify-center items-center gap-[12px] md:gap-[14px] overflow-x-auto md:overflow-visible px-4 md:px-0 pb-2 md:pb-0" style={{ display: "flex", flexDirection: "row", flexWrap: "nowrap", scrollbarWidth: "none" }}>
      <img src="/images/slider-popular/slide-1.png" alt="slide 1" className="w-[130px] h-[200px] md:w-[171px] md:h-[268px] shrink-0" style={{ borderRadius: "10px", objectFit: "cover", display: "block" }} />
      <img src="/images/slider-popular/slide-2.png" alt="slide 2" className="w-[130px] h-[200px] md:w-[171px] md:h-[268px] shrink-0" style={{ borderRadius: "10px", objectFit: "cover", display: "block" }} />
      <img src="/images/slider-popular/slide-3.png" alt="slide 3" className="w-[130px] h-[200px] md:w-[171px] md:h-[268px] shrink-0" style={{ borderRadius: "10px", objectFit: "cover", display: "block" }} />
      <img src="/images/slider-popular/slide-4.png" alt="slide 4" className="w-[130px] h-[200px] md:w-[171px] md:h-[268px] shrink-0" style={{ borderRadius: "10px", objectFit: "cover", display: "block" }} />
      <img src="/images/slider-popular/slide-5.png" alt="slide 5" className="w-[130px] h-[200px] md:w-[171px] md:h-[268px] shrink-0" style={{ borderRadius: "10px", objectFit: "cover", display: "block" }} />
      <img src="/images/slider-popular/slide-6.png" alt="slide 6" className="w-[130px] h-[200px] md:w-[171px] md:h-[268px] shrink-0" style={{ borderRadius: "10px", objectFit: "cover", display: "block" }} />
      <div className="relative w-[130px] h-[200px] md:w-[171px] md:h-[268px] shrink-0">
        <img src="/images/slider-popular/slide-7.png" alt="slide 7" className="w-full h-full" style={{ borderRadius: "10px", objectFit: "cover", display: "block" }} />
        <div style={{ width: "40px", height: "40px", background: "#FFFFFF", borderRadius: "50%", position: "absolute", left: "-20px", top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>
          <img src="/images/wp-chevron-down.svg" alt="next" style={{ width: "18px", height: "18px", display: "block", transform: "rotate(90deg)" }} />
        </div>
      </div>
    </div>
  </div>
  <img src="/images/hero-wave.svg" alt="hero wave" style={{ width: "100%", display: "block", position: "absolute", bottom: 0, left: 0, transform: "scaleX(-1)" }} />
</section>

      {/* بخش ۳: FanFiction - 1440x701 - #F6F6F6 + موج لبه پایین چسبیده به چپ */}
      <section className="w-full bg-[#F6F6F6] relative">
        <div className="max-w-[1440px] h-[701px] mx-auto px-6"></div>
    <img src="/images/fanfiction-bottom.png" alt="fanfiction bottom" style={{ width: "60%", display: "block", position: "absolute", bottom: 0, left: 0, transform: "scaleX(-1)" }} />
  {/* باکس سکشن 3 */}
<div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "1281px", maxWidth: "90%", height: "645px", background: "#B9C8F5", borderRadius: "15px", zIndex: 20, overflow: "hidden" }}>
  {/* پس‌زمینه تک‌عکس - وقتی آماده شد فقط این خط فعال میشه */}
   <img src="/images/fanfiction-desktop.svg" alt="bg" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", borderRadius: "15px", zIndex: 0 }} /> 

  <span className="text-[36px] font-black text-black" style={{ position: "absolute", top: "70px", left: 0, right: 0, textAlign: "center", zIndex: 1 }}>فن‌فیکشن‌هایی که باید بخوانید</span>
  {/* اسلایدر داخل باکس - سر جاش مونده */}
  <div dir="rtl" style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "flex-start", gap: "12px", paddingRight: "185px", paddingLeft: "185px", boxSizing: "border-box", flexWrap: "nowrap", position: "relative", zIndex: 1 }}>
    <img src="/images/slider-popular/slide-1.png" alt="slide 1" style={{ width: "119px", height: "186px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    <img src="/images/slider-popular/slide-2.png" alt="slide 2" style={{ width: "119px", height: "186px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    <img src="/images/slider-popular/slide-3.png" alt="slide 3" style={{ width: "119px", height: "186px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    <img src="/images/slider-popular/slide-4.png" alt="slide 4" style={{ width: "119px", height: "186px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    <img src="/images/slider-popular/slide-5.png" alt="slide 5" style={{ width: "119px", height: "186px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    <img src="/images/slider-popular/slide-6.png" alt="slide 6" style={{ width: "119px", height: "186px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    <div style={{ position: "relative", width: "119px", height: "186px", flexShrink: 0 }}>
      <img src="/images/slider-popular/slide-7.png" alt="slide 7" style={{ width: "119px", height: "186px", borderRadius: "10px", objectFit: "cover", display: "block" }} />
      <div style={{ width: "40px", height: "40px", background: "#FFFFFF", borderRadius: "50%", position: "absolute", left: "-20px", top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>
        <img src="/images/wp-chevron-down.svg" alt="next" style={{ width: "18px", height: "18px", display: "block", transform: "rotate(90deg)" }} />
      </div>
    </div>
  </div>
</div>
      </section>

{/* بخش ۴: MiddleSection - 1440x3024 - #FFFFFF + موج بالا و پایین */}
<section className="w-full bg-[#FFFFFF] relative">
<img src="/images/genres-wave.svg" alt="genres wave" style={{ width: "100%", display: "block", position: "absolute", top: 0, left: 0, transform: "scaleX(-1) scaleY(0.9)", transformOrigin: "top" }} />
  <img src="/images/genres-top-right.png" alt="genres top" style={{ display: "block", position: "absolute", top: 0, left: 0, zIndex: 20 }} />
  <img src="/images/genres-section.png" alt="top left second" style={{ position: "absolute", top: 60, left: "125px", zIndex: 21, width: "580px", height: "auto", display: "block" }} />
  {/* باکس سرچ روی genres-section - 385 در 57 گردی 37 */}
<div style={{ position: "absolute", top: "320px", left: "224px", width: "385px", height: "57px", background: "#FFFFFF", borderRadius: "37px", zIndex: 22, boxShadow: "0 10px 30px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", boxSizing: "border-box" }}>
  <div dir="rtl" style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "0 20px" }}>
    <img src="/images/search.svg" alt="search" style={{ width: "20px", height: "20px", display: "block", flexShrink: 0 }} />
    <span className="genre-typing-text text-[16px] font-normal text-black">الیس در سرزمین عجایب</span>
  </div>
</div>
<style>{`
@keyframes genreTyping {
  0% { max-width: 0 }
  50% { max-width: 220px }
  85% { max-width: 220px }
  100% { max-width: 0 }
}
.genre-typing-text {
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  max-width: 0;
  animation: genreTyping 4s steps(25) infinite;
}
`}</style>
  {/* تیتر سمت راست بخش 4 - کنار عکس سمت چپ */}
  <div dir="rtl" style={{ maxWidth: "1281px", margin: "0 auto", paddingTop: "230px", display: "flex", justifyContent: "flex-start", position: "relative", zIndex: 10 }}>
    <div style={{ maxWidth: "560px" }}>
      <h2 className="text-[48px] font-black text-black" style={{ lineHeight: "1.7" }}>
        هر حالی داری،
        <br />
        یه قصه برات داریم
      </h2>
      <p className="text-[20px] font-normal text-[#514F4F]" style={{ marginTop: "16px", lineHeight: "2" }}>
        از عاشقانه و فانتزی تا معمایی و ترسناک،
        <br />
        داستان بعدی‌ات همین‌جا منتظرته.
      </p>
    </div>
  </div>
  {/* 8 کارت بخش 4 - ژانرها - بدون فلش داخل کارت، بدون بوردر */}
<div dir="rtl" style={{ maxWidth: "1281px", margin: "0 auto", marginTop: "158px", position: "relative", zIndex: 10 }}>
  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px 12px" }}>
    <div style={{ height: "107px", background: "#FFFFFF", borderRadius: "10px", display: "flex", alignItems: "center", padding: "0 14px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "80px", height: "80px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
          <img src="/images/genres/genre-1.jpg" alt="genre 1" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        <span className="text-[16px] font-bold text-black">عاشقانه</span>
      </div>
    </div>
    <div style={{ height: "107px", background: "#FFFFFF", borderRadius: "10px", display: "flex", alignItems: "center", padding: "0 14px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "80px", height: "80px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
          <img src="/images/genres/genre-2.jpg" alt="genre 2" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        <span className="text-[16px] font-bold text-black">فانتزی</span>
      </div>
    </div>
    <div style={{ height: "107px", background: "#FFFFFF", borderRadius: "10px", display: "flex", alignItems: "center", padding: "0 14px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "80px", height: "80px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
          <img src="/images/genres/genre-3.jpg" alt="genre 3" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        <span className="text-[16px] font-bold text-black">معمایی</span>
      </div>
    </div>
    <div style={{ height: "107px", background: "#FFFFFF", borderRadius: "10px", display: "flex", alignItems: "center", padding: "0 14px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "80px", height: "80px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
          <img src="/images/genres/genre-4.jpg" alt="genre 4" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        <span className="text-[16px] font-bold text-black">ترسناک</span>
      </div>
    </div>
    <div style={{ height: "107px", background: "#FFFFFF", borderRadius: "10px", display: "flex", alignItems: "center", padding: "0 14px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "80px", height: "80px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
          <img src="/images/genres/genre-5.jpg" alt="genre 5" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        <span className="text-[16px] font-bold text-black">علمی‌تخیلی</span>
      </div>
    </div>
    <div style={{ height: "107px", background: "#FFFFFF", borderRadius: "10px", display: "flex", alignItems: "center", padding: "0 14px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "80px", height: "80px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
          <img src="/images/genres/genre-6.jpg" alt="genre 6" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        <span className="text-[16px] font-bold text-black">درام</span>
      </div>
    </div>
    <div style={{ height: "107px", background: "#FFFFFF", borderRadius: "10px", display: "flex", alignItems: "center", padding: "0 14px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "80px", height: "80px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
          <img src="/images/genres/genre-7.jpg" alt="genre 7" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        <span className="text-[16px] font-bold text-black">ماجراجویی</span>
      </div>
    </div>
    <div style={{ height: "107px", background: "#FFFFFF", borderRadius: "10px", display: "flex", alignItems: "center", padding: "0 14px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "80px", height: "80px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
          <img src="/images/genres/genre-8.jpg" alt="genre 8" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        <span className="text-[16px] font-bold text-black">کمدی</span>
      </div>
    </div>
  </div>
  {/* فلش سمت چپ کل 8 کارت - روی گپ بین بالا و پایین */}
  <div style={{ width: "40px", height: "40px", background: "#FFFFFF", borderRadius: "50%", position: "absolute", left: "-20px", top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 15px rgba(0,0,0,0.2)", zIndex: 5 }}>
    <img src="/images/wp-chevron-down.svg" alt="next" style={{ width: "18px", height: "18px", display: "block", transform: "rotate(90deg)" }} />
  </div>
</div>
{/* باشگاه کتاب - وسط سفید بخش 4 */}
<div dir="rtl" style={{ maxWidth: "1281px", margin: "0 auto", marginTop: "300px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "40px", position: "relative", zIndex: 10, transform: "translateY(-40px)" }}>
  {/* قاب عکس + 2 باکس روش */}
  <div style={{ position: "relative", width: "520px", flexShrink: 0 }}>
    <img src="/images/book-club.png" alt="book club" style={{ width: "100%", height: "auto", display: "block" }} />

    {/* باکس بالا */}
    <div style={{ width: "327px", height: "102px", background: "#FFFFFF", borderRadius: "16px", position: "absolute", left: "60px", top: "30%", zIndex: 20, boxShadow: "0 10px 30px rgba(0,0,0,0.12)", padding: "12px 14px" }}>
      <div dir="rtl" className="w-full h-full flex items-start justify-between">
        <div className="flex items-start gap-2">
          <img src="/images/profile-card-1.png" alt="profile" className="w-[36px] h-[36px] rounded-full object-cover block" />
          <div className="flex flex-col gap-2 mt-[6px]">
            <span className="text-[13px] font-bold text-black">رویای خیس</span>
            <span className="text-[12px] text-[#514F4F]">از شوخی و مزاح تا جدایی / تو دو پاراگراف؟</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 mt-[6px] ml-[6px]">
          <img src="/images/heart-3510.svg" alt="heart" className="w-[18px] h-[18px] block" />
          <span className="text-[12px] font-normal text-black">113</span>
        </div>
      </div>
    </div>

    {/* باکس پایین */}
    <div style={{ width: "329px", height: "87px", background: "#FFFFFF", borderRadius: "18px", position: "absolute", left: "-50px", top: "57%", zIndex: 20, boxShadow: "0 10px 30px rgba(0,0,0,0.12)", padding: "12px 14px" }}>
      <div dir="rtl" className="w-full h-full flex items-start justify-between">
        <div className="flex items-start gap-2">
          <img src="/images/profile-card-2.png" alt="profile" className="w-[36px] h-[36px] rounded-full object-cover block" />
          <div className="flex flex-col gap-2 mt-[6px]">
            <span className="text-[13px] font-bold text-black">فصل بی‌پایان</span>
            <span className="text-[12px] text-[#514F4F]">چی تو واتپد؟ (من عاشقشم)</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 mt-[6px] ml-[6px]">
          <img src="/images/heart-3510.svg" alt="heart" className="w-[18px] h-[18px] block" />
          <span className="text-[12px] font-normal text-black">95</span>
        </div>
      </div>
    </div>

  </div>

  <div style={{ maxWidth: "560px" }}>
    <h2 className="text-[50px] font-black text-black" style={{ lineHeight: "1.7" }}>
      باشگاه کتاب شما، اما بزرگتر
      <br />
      (خیلی بزرگتر)
    </h2>
    <p className="text-[18px] font-normal text-[#514F4F]" style={{ marginTop: "16px", lineHeight: "2" }}>
      بخوانید، واکنش نشان دهید و با میلیون‌ها طرفداری که برای داستان‌های مشابه شما زندگی می‌کنند، ارتباط برقرار کنید.
    </p>
  </div>
</div>
  <div className="max-w-[1440px] h-[1250px] mx-auto px-6"></div>
  <img src="/images/studiosman-wave.svg" alt="studios wave" style={{ width: "100%", display: "block", position: "absolute", bottom: 0, left: 0, transform: "scaleY(0.95)", transformOrigin: "bottom" }} />
  <img src="/images/studio-bottom-left.png" alt="studio bottom" style={{ display: "block", position: "absolute", bottom: 0, right: 0, zIndex: 5 }} />
{/* 3 عکس مستقل سمت چپ موج پایینی بخش 4 */}
{/* عکس بالایی + 2 باکس */}
<div style={{ position: "absolute", bottom: "850px", left: "130px", width: "192px", height: "285px", zIndex: 30 }}>
  <img src="/images/studios/studio-1.jpg" alt="studio 1" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", borderRadius: "10px" }} />
  {/* باکس اول - همون مال خودت */}
  <div style={{ position: "absolute", left: "188px", top: "60%", transform: "translateY(-50%)", width: "320px", height: "92px", background: "#FFFFFF", borderRadius: "10px", boxShadow: "4px 5px 7.4px rgba(0,0,0,0.10)", padding: "10px 14px", boxSizing: "border-box", zIndex: 20, display: "flex", alignItems: "center" }}>
    <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
      <span className="text-[12px] font-normal text-[#514F4F]" style={{ lineHeight: "1.9" }}>«تماشای موفقیت از طریق پنجره‌ام فوق‌العاده و یک موهبت بوده است.»</span>
      <span className="text-[12px] font-bold text-black" style={{ width: "100%", textAlign: "left" }}>نازنین رحمانی</span>
    </div>
  </div>
  {/* باکس دوم - همون مال خودت */}
  <div style={{ position: "absolute", left: "50px", top: "calc(100% - 10px)", width: "320px", height: "92px", background: "#FFFFFF", borderRadius: "10px", boxShadow: "4px 5px 7.4px rgba(0,0,0,0.10)", padding: "10px 14px", boxSizing: "border-box", zIndex: 20, display: "flex", alignItems: "center" }}>
    <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: "4px", width: "100%" }}>
      <span className="text-[12px] font-normal text-[#514F4F]" style={{ lineHeight: "1.8" }}>«از این اپلیکیشن گرفته تا کتاب‌فروشی‌ها و پرده بزرگ سینما، هیچ‌کدام از این‌ها بدون خوانندگان اتفاق نمی‌افتاد.»</span>
      <span className="text-[12px] font-bold text-black" style={{ width: "100%", textAlign: "left" }}>علی رمضانی</span>
    </div>
  </div>
</div>
{/* عکس وسطی + باکس سوم زیرش */}
<div style={{ position: "absolute", bottom: "650px", left: "470px", width: "192px", height: "250px", zIndex: 20 }}>
  <img src="/images/studios/studio-3.jpg" alt="studio 3" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", borderRadius: "10px" }} />
  {/* باکس سوم - یکم اومد بالاتر */}
  <div style={{ position: "absolute", left: "-180px", top: "calc(100% + -15px)", width: "320px", height: "92px", background: "#FFFFFF", borderRadius: "10px", boxShadow: "4px 5px 7.4px rgba(0,0,0,0.10)", padding: "10px 14px", boxSizing: "border-box", zIndex: 20, display: "flex", alignItems: "center" }}>
    <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: "4px", width: "100%" }}>
      <span className="text-[12px] font-normal text-[#514F4F]" style={{ lineHeight: "1.8" }}>«سفر فلوت خیلی معنی داره. امیدوارم هر جور که تجربه‌اش می‌کنی، روت تأثیر بذاره.»</span>
      <span className="text-[12px] font-bold text-black" style={{ width: "100%", textAlign: "left" }}>بهاره نادری</span>
    </div>
  </div>
</div>
<img src="/images/studios/studio-2.webp" alt="studio 2" style={{ position: "absolute", bottom: "450px", left: "15px", width: "420px", height: "auto", display: "block", zIndex: 10 }} />
{/* متن سمت راست موج پایینی بخش 4 */}
<div dir="rtl" style={{ position: "absolute", bottom: "610px", right: "120px", maxWidth: "520px", zIndex: 10, textAlign: "right" }}>
  <h2 className="text-[48px] font-black text-black" style={{ lineHeight: "1.7" }}>
    جایی که داستان‌ها به فندوم تبدیل می‌شوند.
  </h2>
  <p className="text-[18px] font-normal text-[#514F4F]" style={{ marginTop: "16px", lineHeight: "2" }}>
    نوشتن را از جایی شروع کنید که خالقان با هم رشد می‌کنند و داستان‌ها راه خود را به کتاب‌ها، تلویزیون و فیلم پیدا می‌کنند.
  </p>
</div>
{/* اسلایدر پایینی بخش 4 */}
<div style={{ position: "absolute", bottom: "65px", left: 0, right: 0, zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: "27px" }}>
  {/* عنوان اسلایدر */}
  <div dir="rtl" style={{ width: "1281px", maxWidth: "90%", display: "flex", justifyContent: "flex-start", boxSizing: "border-box", paddingRight: "8px" }}>
    <span className="text-[26px] font-bold text-black">بخوانید. تماشا کنید. وسواس به خرج دهید.</span>
  </div>
  {/* ردیف کارت‌ها */}
  <div dir="rtl" style={{ width: "1281px", maxWidth: "90%", display: "flex", alignItems: "center", justifyContent: "flex-start", gap: "14px", flexWrap: "nowrap", boxSizing: "border-box", paddingRight: "8px" }}>
    <img src="/images/slider-watch/slide-1.png" alt="slide 1" style={{ width: "171px", height: "268px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    <img src="/images/slider-watch/slide-2.png" alt="slide 2" style={{ width: "171px", height: "268px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    <img src="/images/slider-watch/slide-3.png" alt="slide 3" style={{ width: "171px", height: "268px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    <img src="/images/slider-watch/slide-4.png" alt="slide 4" style={{ width: "171px", height: "268px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    <img src="/images/slider-watch/slide-5.png" alt="slide 5" style={{ width: "171px", height: "268px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    <img src="/images/slider-watch/slide-6.png" alt="slide 6" style={{ width: "171px", height: "268px", borderRadius: "10px", objectFit: "cover", display: "block", flexShrink: 0 }} />
    {/* کارت هفتم + فلش */}
    <div style={{ position: "relative", width: "171px", height: "268px", flexShrink: 0 }}>
      <img src="/images/slider-watch/slide-7.png" alt="slide 7" style={{ width: "171px", height: "268px", borderRadius: "10px", objectFit: "cover", display: "block" }} />
      <div style={{ width: "40px", height: "40px", background: "#FFFFFF", borderRadius: "50%", position: "absolute", left: "-20px", top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 15px rgba(0,0,0,0.2)", zIndex: 5 }}>
        <img src="/images/wp-chevron-down.svg" alt="next" style={{ width: "18px", height: "18px", display: "block", transform: "rotate(90deg)" }} />
      </div>
    </div>
  </div>
</div>
</section>

{/* بخش ۵: Footer - 1440x1196 - #000000 + عکس بالا و موج پایین */}
<footer className="w-full bg-[#000000] relative">
  <img src="/images/getapp-section.png" alt="getapp" style={{ width: "100%", display: "block", position: "absolute", top: 0, left: 0 }} />
  <div className="max-w-[1440px] h-[1196px] mx-auto px-6"></div>
  {/* کادر سفید سمت راست بخش 5 - 588 در 477 */}
<div dir="rtl" style={{ position: "absolute", top: "160px", right: "120px", width: "500px", height: "620px", background: "#FFFFFF", borderRadius: "10px", zIndex: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "16px", padding: "30px", boxSizing: "border-box", textAlign: "center" }}>
  <h2 className="text-[36px] font-black text-black" style={{ lineHeight: "1.8" }}>
    مطالعه‌ات داره به جاهای
    <br />
     خوبی می‌رسه
  </h2>
 <p className="text-[16px] font-normal text-[#514F4F]" style={{ lineHeight: "2" }}>
  برنامه Wattpad را دریافت کنید و  داستان‌ها و مطالب مورد
  <br />
    علاقه‌تان را در جیبتان داشته باشید.
</p>
  {/* کادر خالی QR - فقط بوردر */}
  <div style={{ width: "280px", height: "280px", border: "1px solid #D9D9D9", borderRadius: "8px", background: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", boxSizing: "border-box" }}>
   <span className="text-[14px] font-normal text-black">کد QR را اسکن کنید</span>
<img src="/images/qr-code.png" alt="qr" style={{ width: "120px", height: "120px", objectFit: "contain", display: "block" }} />
  </div>
</div>
  <img src="/images/footer-wave.svg" alt="footer wave" style={{ width: "100%", display: "block", position: "absolute", bottom: 0, left: 0 }} />
</footer>
    </main>
  );
}