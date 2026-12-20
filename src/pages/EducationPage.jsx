// src/pages/EducationPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { allIcons } from "../components/Icons";

export const EducationPage = () => {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <PageHeader
        title="Học Vấn & Chứng Chỉ"
        subtitle="Nền tảng kiến thức của tôi"
      />

      {/* Học Vấn */}
      <div className="mb-12">
        <h3 className="text-xl font-semibold text-white mb-6">Học Vấn</h3>
        <div className="relative pl-8 border-l border-zinc-800">
          <div className="mb-8 p-6 bg-zinc-950 border border-zinc-800 rounded-lg relative">
            <span className="absolute left-0 top-8 -translate-x-[calc(50%+1px)] bg-white w-3 h-3 rounded-full border-2 border-black"></span>
            <h4 className="text-xl font-bold text-white">
              Đại học Công Thương TPHCM (HUIT)
            </h4>
            <p className="text-zinc-400 text-sm font-mono my-2">
              2024 - 2028 (Sinh viên năm 3)
            </p>
            <p className="text-zinc-300 text-sm md:text-base">
              <span className="font-semibold text-white">Chuyên ngành:</span> Kỹ
              thuật Phần mềm (Công nghệ Phần mềm)
            </p>
            <p className="text-zinc-400 text-sm md:text-base mt-2">
              <span className="font-semibold text-white">Trọng tâm:</span> Kiến
              trúc phần mềm phân tầng, tối ưu hóa cơ sở dữ liệu và phát triển hệ
              thống thông tin doanh nghiệp.
            </p>
          </div>
        </div>
      </div>

      {/* Chứng chỉ */}
      <div>
        <h3 className="text-xl font-semibold text-white mb-6">
          Chứng Chỉ &amp; Khóa Học
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-zinc-950 border border-zinc-800 p-5 rounded-lg flex items-center space-x-4">
            <allIcons.award className="w-8 h-8 text-white flex-shrink-0" />
            <div>
              <h4 className="text-base font-semibold text-white">
                n8n Automation Professional
              </h4>
              <p className="text-sm text-zinc-400">n8n.io Official</p>
            </div>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 p-5 rounded-lg flex items-center space-x-4">
            <allIcons.award className="w-8 h-8 text-white flex-shrink-0" />
            <div>
              <h4 className="text-base font-semibold text-white">
                Advanced SQL for Data Analysis
              </h4>
              <p className="text-sm text-zinc-400">Coursera</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
