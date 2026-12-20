// src/pages/HomePage.jsx
import React from "react";
import { Typewriter } from "../components/Typewriter";
import { images } from "../assets";
import PersonalIfnormation from "../data/personalInfo.js";

export const HomePage = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center h-full text-center md:text-left p-4 md:p-0">
      <div className="relative mb-8 md:mb-0 md:mr-12 flex-shrink-0">
        <img
          src={images.avatar}
          alt={PersonalIfnormation.name}
          className="rounded-full w-44 h-44 md:w-52 md:h-52 object-cover border border-zinc-700 grayscale-[15%] hover:grayscale-0 transition-all duration-300"
        />
      </div>
      <div className="max-w-2xl">
        <span className="text-sm uppercase tracking-widest font-medium text-zinc-500">
          Xin chào, tôi là
        </span>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white my-3">
          {PersonalIfnormation.name}
        </h1>
        <h2 className="text-xl md:text-2xl font-medium text-zinc-300 h-9 font-mono">
          <Typewriter
            texts={[
              "Full-stack Developer",
              "ERP & Backend Engineer",
              "Student at HUIT",
              "Automation Developer",
            ]}
          />
        </h2>
        <p className="text-zinc-400 mt-5 text-base md:text-lg leading-relaxed">
          Sinh viên năm 3 ngành Công nghệ Thông tin (CNPM) tại Đại học Công
          Thương TPHCM (HUIT). Tập trung xây dựng hệ thống phần mềm quản trị
          (ERP/POS), backend hiệu năng cao và tự động hóa quy trình vận hành.
        </p>
      </div>
    </div>
  );
};
