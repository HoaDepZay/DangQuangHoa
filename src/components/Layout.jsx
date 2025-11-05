// src/components/Layout.jsx
import React from "react"; // Đã xóa useState, useEffect
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import PersonalIfnormation from "../data/personalInfo"; // Import thông tin

export const Layout = ({ pages, activePageIndex, onNavClick, children }) => {
  return (
    /**
     * Div gốc:
     * - 'flex': Sử dụng Flexbox.
     * - 'flex-col-reverse': Mobile: Xếp theo cột ĐẢO NGƯỢC
     * (Navbar ở dưới, main ở trên).
     * - 'md:flex-row': Desktop: Chuyển sang xếp HÀNG NGANG
     * (Navbar bên trái, main bên phải).
     * - 'h-screen': Chiếm 100% chiều cao màn hình.
     */
    <div className="flex flex-col-reverse md:flex-row h-screen bg-gray-900 text-white">
      {/* ===== 1. NAVBAR (ĐÃ DI CHUYỂN LÊN TRÊN) ===== */}
      {/* - Trên 'md:flex-row' (Desktop): Vì đứng đầu, nó sẽ ở bên TRÁI.
        - Trên 'flex-col-reverse' (Mobile): Vì đứng đầu, nó bị đảo xuống DƯỚI CÙNG.
      */}
      <Navbar
        pages={pages}
        activePageIndex={activePageIndex}
        onNavClick={onNavClick}
      />

      {/* ===== 2. MAIN (ĐÃ DI CHUYỂN XUỐNG DƯỚI) ===== */}
      {/* - Trên 'md:flex-row' (Desktop): Vì đứng sau, nó sẽ ở bên PHẢI.
        - Trên 'flex-col-reverse' (Mobile): Vì đứng sau, nó bị đảo lên TRÊN CÙNG.
      */}
      <main className="flex-1 flex flex-col">
        {/* Header (CHO MOBILE) - Sẽ ẨN trên desktop */}
        <header className="w-full bg-black border-b border-gray-900 p-4 sticky top-0 z-40 md:hidden">
          <h1 className="text-xl font-bold text-white text-center">
            {PersonalIfnormation.name}
          </h1>
        </header>

        {/* Vùng nội dung cuộn (Children + Footer) */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          {/* Div này để HomePage (với h-full) lấp đầy */}
          <div className="flex-1 h-full">{children}</div>

          {/* Footer (đã được cấu hình ẩn trên mobile) */}
          <Footer />
        </div>
      </main>
    </div>
  );
};
