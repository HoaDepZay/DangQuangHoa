// src/pages/SkillsPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { allIcons } from "../components/Icons";

export const SkillsPage = () => {
  const skillsData = {
    "Chuyên môn & Công cụ": [
      { name: "n8n (Automation)", level: 95 },
      { name: "ERP Implementation", level: 85 },
      { name: "Business Process Analysis", level: 80 },
      { name: "Hệ thống Quản lý Đơn hàng (OMS)", level: 90 },
      { name: "SQL (Database)", level: 75 },
      { name: "Node.js (Backend)", level: 60 },
      { name: "React (Frontend)", level: 50 },
    ],
    "Ngôn ngữ & Kỹ năng mềm": [
      "Tiếng Anh (Giao tiếp chuyên ngành)",
      "Phân tích & Giải quyết vấn đề",
      "Tư duy logic & hệ thống",
      "Tự học & Nghiên cứu công nghệ mới",
    ],
  };

  return (
    <div className="w-full">
      <PageHeader title="Kỹ Năng" subtitle="Công cụ và năng lực chuyên môn" />

      {/* Kỹ năng chuyên môn & Công cụ */}
      <div className="mb-12">
        <h3 className="text-3xl font-semibold text-white mb-6">
          Chuyên môn & Công cụ
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {skillsData["Chuyên môn & Công cụ"].map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-1">
                <span className="text-lg font-medium text-gray-200">
                  {skill.name}
                </span>
                <span className="text-sm font-medium text-blue-400">
                  {skill.level}%
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div
                  className="bg-blue-500 h-2.5 rounded-full"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kỹ năng mềm */}
      <div>
        <h3 className="text-3xl font-semibold text-white mb-6">
          Ngôn ngữ & Kỹ năng mềm
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillsData["Ngôn ngữ & Kỹ năng mềm"].map((skill) => (
            <div
              key={skill}
              className="bg-gray-900 p-4 rounded-lg flex items-center"
            >
              <allIcons.checkCircle className="w-5 h-5 text-blue-500 mr-3" />
              <span className="text-gray-200">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
