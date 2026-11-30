import "./globals.css";

export const metadata = {
  title: "داستان‌خوان",
  description: "وب‌اپ داستان‌نویسی فارسی",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
        />
      </head>
      <body style={{ fontFamily: "Vazirmatn, sans-serif" }} className="bg-[#FFF6EC]">
        {children}
      </body>
    </html>
  );
}