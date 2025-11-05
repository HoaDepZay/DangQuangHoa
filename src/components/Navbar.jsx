// src/components/Navbar.jsx
import React from "react"; // KHÔNG CÒN useState, useEffect
import { allIcons } from "./Icons";
import PersonalIfnormation from "../data/personalInfo";

export const Navbar = ({ pages, activePageIndex, onNavClick }) => {
  // KHÔNG CÒN LOGIC isMobile. Tailwind sẽ xử lý tất cả.
  return (
    <nav
      className="
      z-50 border-gray-900 bg-black
      
      /* === MOBILE (Mặc định) === */
      w-full h-auto border-t
      
      /* === DESKTOP (Từ 'md:' trở lên) === */
      md:w-64 md:h-screen md:p-6 md:border-t-0 md:border-r md:sticky md:top-0
    "
    >
      {/* --- Tiêu đề (Sidebar Desktop) --- */}
      <div className="hidden md:block mb-10">
               {" "}
        <h1 className="text-2xl font-bold text-white md:text-center">
                    {PersonalIfnormation.name}       {" "}
        </h1>
             {" "}
      </div>

      {/* --- Danh sách các liên kết --- */}
      <ul
        className="
        flex items-center
        p-1                             /* ĐÃ SỬA: p-2 -> p-1 (Làm mỏng thanh nav) */
        flex-nowrap
        overflow-x-auto                 /* Cho phép cuộn ngang */
        
        md:flex-col md:space-y-2
        md:items-start
        md:p-0
        md:overflow-x-hidden
      "
      >
        {pages.map((page, index) => {
          const Icon = allIcons[page.icon];
          const isActive = index === activePageIndex;

          return (
            <li key={page.id} className="w-auto md:w-full">
              <button
                onClick={() => onNavClick(page.id)}
                className={`
                  flex items-center rounded-lg transition-all
                  
                  /* === MOBILE (Mặc định) === */
                  flex-col p-1 min-w-[70px]  /* ĐÃ SỬA: p-2 -> p-1 (Làm mỏng) */
                  
                  /* === DESKTOP (Từ 'md:' trở lên) === */
                  md:flex-row md:w-full md:space-x-3 
                  md:text-left md:px-4 md:py-2.5
                  
                  /* === Trạng thái Active (responsive) === */
                  ${
                    isActive
                      ? "text-white bg-blue-600 md:bg-red-800 md:shadow-lg" // ĐÃ THÊM: Hiệu ứng "viên thuốc" cho mobile
                      : "text-gray-400 hover:text-gray-300 md:hover:bg-gray-800 md:hover:text-white"
                  }
                `}
              >
                {/* --- Icon --- */}
                <Icon
                  className="
                  w-5 h-5 mb-0.5  /* ĐÃ SỬA: w-6 h-6 mb-1 -> w-5 h-5 mb-0.5 (Mỏng hơn) */
                  md:w-5 md:h-5 md:mb-0
                "
                />

                {/* --- Tên trang --- */}
                <span
                  className="
                  text-xs font-medium truncate w-full text-center
                  md:text-base md:font-medium md:text-left
                "
                >
                  {page.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
