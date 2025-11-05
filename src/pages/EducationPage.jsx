// src/pages/EducationPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { allIcons } from "../components/Icons";

export const EducationPage = () => {
  return (
    <div className="w-full">
      <PageHeader
        title="Học Vấn & Chứng Chỉ"
        subtitle="Nền tảng kiến thức của tôi"
      />

      {/* Học Vấn */}
      <div className="mb-12">
        <h3 className="text-3xl font-semibold text-white mb-6">Học Vấn</h3>
        <div className="relative pl-8 border-l-2 border-gray-700">
          {/* Mục HUIT */}
          <div className="mb-8 p-6 bg-gray-900 rounded-lg shadow-lg relative">
            <span className="absolute left-0 top-8 -translate-x-[calc(50%+1px)] bg-blue-500 w-4 h-4 rounded-full border-4 border-gray-900"></span>
            <h4 className="text-2xl font-bold text-white">
              Đại học Công Thương TPHCM (HUIT)
            </h4>
            <p className="text-blue-400 font-medium my-2">
              2024 - 2028 (Dự kiến)
            </p>
            <p className="text-gray-300">
              <span className="font-semibold">Chuyên ngành:</span> Kỹ thuật Phần
              mềm (Công nghệ Phần mềm)
            </p>
            <p className="text-gray-300 mt-2">
              <span className="font-semibold">Điểm nổi bật:</span> GPA 3.x/4.0,
              tham gia CLB Tin học, nghiên cứu về tối ưu hóa cơ sở dữ liệu.
            </p>
          </div>
        </div>
      </div>

      {/* Chứng chỉ */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-6">
          Chứng Chỉ & Khóa Học
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900 p-6 rounded-lg flex items-center space-x-4">
            <allIcons.award className="w-10 h-10 text-blue-400 flex-shrink-0" />
            <div>
              <h4 className="text-xl font-semibold text-white">
                n8n Automation Professional
              </h4>
              <p className="text-gray-400">n8n.io Official</p>
            </div>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg flex items-center space-x-4">
            <allIcons.award className="w-10 h-10 text-blue-400 flex-shrink-0" />
            <div>
              <h4 className="text-xl font-semibold text-white">
                Advanced SQL for Data Analysis
              </h4>
              <p className="text-gray-400">Coursera</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
