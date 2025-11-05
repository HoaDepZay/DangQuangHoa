// src/pages/HomePage.jsx
import React from "react";
import { Typewriter } from "../components/Typewriter";
import { images } from "../assets";
import PersonalIfnormation from "../data/personalInfo.js";
export const HomePage = () => {
  return (
    // CODE ĐÚNG BẠN CẦN THAY THẾ
    // ĐÃ SỬA
    <div className="flex flex-col md:flex-row items-center justify-center h-full text-center md:text-left p-4 md:p-0">
      <style>{`
        @keyframes pulse-ring {
          0% { box-shadow: 0 0 0 0px rgba(59, 130, 246, 0.7); }
          100% { box-shadow: 0 0 0 20px rgba(59, 130, 246, 0); }
        }
        .animate-pulse-ring {
          animation: pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
      <div className="relative mb-8 md:mb-0 md:mr-12 flex-shrink-0">
        <img
          src={images.avatar}
          alt={PersonalIfnormation.name}
          className="rounded-full w-48 h-48 md:w-56 md:h-56 object-cover border-4 border-blue-600 shadow-lg animate-pulse-ring"
        />
      </div>
      <div className="max-w-2xl">
        <span className="text-lg md:text-xl font-medium text-gray-400">
          Xin chào, tôi là
        </span>
        <h1 className="text-3xl md:text-7xl font-extrabold text-white my-3">
          {PersonalIfnormation.name}
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-400 h-10">
          <Typewriter
            texts={[
              "Student at HUIT",
              "IT Collaborator",
              "ERP Specialist",
              "n8n Developer",
            ]}
          />
        </h2>
        <p className="text-gray-300 mt-6 text-lg">
          Sinh viên năm 2 ngành CNTT (CNPM) tại Đại học Công Thương TPHCM
          (HUIT). Đam mê tối ưu hóa luồng vận hành doanh nghiệp.
        </p>
      </div>
    </div>
  );
};
