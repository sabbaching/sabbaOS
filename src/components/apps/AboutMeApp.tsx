import React, { useState } from 'react';
import { MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import {
  ABOUT_COPY,
  CAREER_TIMELINE,
  CONTACT_INFO,
  CORE_STRENGTHS,
} from '../../data/portfolioData';

interface AboutMeAppProps {
  initialSection?: 'overview' | 'timeline';
  onOpenProjects: () => void;
  onOpenContact: () => void;
}

export const AboutMeApp: React.FC<AboutMeAppProps> = ({
  initialSection = 'overview',
  onOpenProjects,
  onOpenContact,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline'>(initialSection);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex min-h-full flex-col bg-white text-[#3B2314]">
      {/* Notepad-style menu bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#3B2314] bg-[#FFF8E6] px-4 py-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 font-mono text-xs font-bold whitespace-nowrap shrink-0 rounded-[4px] border-2 transition-colors ${
              activeTab === 'overview'
                ? 'border-[#3B2314] bg-[#FF7EB6] text-[#3B2314]'
                : 'border-transparent hover:border-[#3B2314] hover:bg-[#FFD15C]'
            }`}
          >
            Profile Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('timeline')}
            className={`px-3 py-1.5 font-mono text-xs font-bold whitespace-nowrap shrink-0 rounded-[4px] border-2 transition-colors ${
              activeTab === 'timeline'
                ? 'border-[#3B2314] bg-[#FF7EB6] text-[#3B2314]'
                : 'border-transparent hover:border-[#3B2314] hover:bg-[#FFD15C]'
            }`}
          >
            Career Timeline
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenProjects}
            className="px-3 py-1.5 font-mono text-xs font-bold whitespace-nowrap shrink-0 rounded-[4px] border-2 border-[#3B2314] bg-[#FFD15C] hover:bg-[#FF8A3D] transition-colors"
          >
            View Case Studies
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="px-3 py-1.5 font-mono text-xs font-bold whitespace-nowrap shrink-0 rounded-[4px] border-2 border-[#3B2314] bg-[#FF8A3D] hover:bg-[#ff7820] transition-colors"
          >
            Hire Sabba
          </button>
        </div>
      </div>

      {activeTab === 'overview' ? (
        <div className="p-5 sm:p-6 space-y-6">
          {/* Intro split with portrait */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[200px_1fr] items-stretch">
            <div className="overflow-hidden rounded-[6px] border-2 border-[#3B2314] bg-[#FFE5D4]">
              {!imgError ? (
                <img
                  src="/src/assets/images/sabba_portrait_1796810889406.jpg"
                  alt="Portrait of Sabba Irfan in her Hong Kong workspace"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-60 w-full object-cover md:h-full"
                />
              ) : (
                <div className="flex h-60 md:h-full w-full flex-col items-center justify-center p-4 text-center">
                  <Sparkles className="h-8 w-8 text-[#3B2314]" />
                  <span className="mt-2 font-mono text-xs font-bold">Sabba Irfan</span>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#6E4730]">
                  <span className="inline-flex items-center gap-1 font-bold text-[#3B2314]">
                    <MapPin className="h-3.5 w-3.5" />
                    {CONTACT_INFO.location}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{CONTACT_INFO.role}</span>
                  <span aria-hidden="true">/</span>
                  <span>5+ Years Experience</span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-[#3B2314] sm:text-3xl [text-wrap:balance]">
                  {ABOUT_COPY.greeting}
                </h1>

                <p className="text-[15px] leading-relaxed text-[#3B2314]">
                  {ABOUT_COPY.bio}
                </p>
                <p className="text-sm leading-relaxed text-[#6E4730]">
                  {ABOUT_COPY.secondaryBio}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-[#3B2314]/15 pt-3 text-xs font-mono">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-1 font-bold text-[#3B2314] underline decoration-2 decoration-[#FF8A3D] underline-offset-4 hover:text-[#FF8A3D]"
                >
                  {CONTACT_INFO.email}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <span aria-hidden="true" className="text-[#6E4730]">/</span>
                <a
                  href={CONTACT_INFO.linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#3B2314] underline decoration-2 decoration-[#FF7EB6] underline-offset-4 hover:text-[#FF8A3D]"
                >
                  {CONTACT_INFO.linkedinLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Four Core Strengths */}
          <div className="space-y-3 border-t-2 border-[#3B2314] pt-5">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-mono text-sm font-bold uppercase tracking-wide text-[#3B2314]">
                Four Core Strengths
              </h2>
              <span className="font-mono text-xs text-[#6E4730]">
                Strategy / Editorial / PR
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CORE_STRENGTHS.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-[5px] border-2 border-[#3B2314] bg-[#FFF8E6] p-4"
                >
                  <div className="font-mono text-xs font-bold text-[#FF8A3D] tabular-nums">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-1 text-base font-bold text-[#3B2314]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#6E4730]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-baseline justify-between gap-4 border-b-2 border-[#3B2314] pb-3">
            <h2 className="text-xl font-bold tracking-tight text-[#3B2314]">
              Career Timeline (2020-2026)
            </h2>
            <span className="font-mono text-xs text-[#6E4730]">
              Hong Kong / Asia / Europe
            </span>
          </div>

          <div className="divide-y divide-[#3B2314]/15">
            {CAREER_TIMELINE.map((entry) => (
              <div
                key={`${entry.period}-${entry.organisation}`}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[120px_1fr]"
              >
                <div className="font-mono text-sm font-bold text-[#FF8A3D] tabular-nums">
                  {entry.period}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <h3 className="text-base font-bold text-[#3B2314]">
                      {entry.role}
                    </h3>
                    <span className="text-sm font-semibold text-[#6E4730]">
                      at {entry.organisation}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-[#6E4730]">
                    {entry.location}
                  </div>
                  <p className="pt-1 text-sm leading-relaxed text-[#3B2314]">
                    {entry.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
