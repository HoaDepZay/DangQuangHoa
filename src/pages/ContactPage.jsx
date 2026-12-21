// src/pages/ContactPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { TiltCard3D } from "../components/TiltCard3D";
import { allIcons } from "../components/Icons";
import { useLanguage } from "../context/LanguageContext";

export const ContactPage = () => {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-5xl mx-auto">
      <PageHeader title={t.contact.title} subtitle={t.contact.subtitle} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <TiltCard3D maxTilt={6} className="rounded-lg">
          <a
            href="https://www.facebook.com/angquanghoa.2024/about"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 hover:border-white p-8 rounded-lg transition-colors h-full"
          >
            <allIcons.facebook className="w-10 h-10 text-white mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-white mb-1">Facebook</h4>
            <p className="text-sm text-zinc-400">{t.contact.facebookDesc}</p>
          </a>
        </TiltCard3D>

        <TiltCard3D maxTilt={6} className="rounded-lg">
          <a
            href="https://github.com/HoaDepZay"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 hover:border-white p-8 rounded-lg transition-colors h-full"
          >
            <allIcons.github className="w-10 h-10 text-white mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-white mb-1">GitHub</h4>
            <p className="text-sm text-zinc-400">{t.contact.githubDesc}</p>
          </a>
        </TiltCard3D>

        <TiltCard3D maxTilt={6} className="rounded-lg">
          <a
            href="mailto:dangquanghoa206@gmail.com"
            className="block bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 hover:border-white p-8 rounded-lg transition-colors h-full"
          >
            <allIcons.mail className="w-10 h-10 text-white mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-white mb-1">Email</h4>
            <p className="text-sm text-zinc-400">dangquanghoa206@gmail.com</p>
          </a>
        </TiltCard3D>
      </div>
    </div>
  );
};
