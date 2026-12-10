import React, { useState } from 'react';
import { Folder, FileText, Globe, ArrowRight, Check } from 'lucide-react';
import { CASE_STUDIES } from '../../data/portfolioData';
import type { ProjectCategory } from '../../types/os';

interface ProjectsAppProps {
  initialProjectId?: string;
  onOpenInBrowser: (path: string) => void;
}

const FOLDER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Case Studies' },
  { id: 'editorial', label: 'Editorial & Books' },
  { id: 'web', label: 'Web & UX Copy' },
  { id: 'pr', label: 'Global PR Ops' },
];

export const ProjectsApp: React.FC<ProjectsAppProps> = ({
  initialProjectId,
  onOpenInBrowser,
}) => {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(
    initialProjectId || CASE_STUDIES[0].id
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleStudies =
    category === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === category);

  const selectedStudy =
    visibleStudies.find((cs) => cs.id === selectedId) || visibleStudies[0];

  return (
    <div className="flex min-h-full flex-col bg-white text-[#3B2314]">
      {/* Orange / Yellow Folder Tabs Bar */}
      <div className="flex flex-wrap items-center gap-1.5 border-b-2 border-[#3B2314] bg-[#FFE5D4] px-3 pt-2.5 pb-0">
        {FOLDER_TABS.map((tab) => {
          const active = category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setCategory(tab.id);
                const nextList =
                  tab.id === 'all'
                    ? CASE_STUDIES
                    : CASE_STUDIES.filter((cs) => cs.category === tab.id);
                if (nextList.length > 0 && !nextList.some((c) => c.id === selectedId)) {
                  setSelectedId(nextList[0].id);
                }
              }}
              className={`inline-flex items-center gap-1.5 rounded-t-[6px] border-2 border-b-0 border-[#3B2314] px-3 py-1.5 font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#FFD15C] text-[#3B2314] -mb-[2px] pb-2'
                  : 'bg-[#FFF8E6] text-[#6E4730] hover:bg-[#FF8A3D] hover:text-[#3B2314]'
              }`}
            >
              <Folder className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Explorer Split Pane */}
      <div className="grid flex-1 grid-cols-1 md:grid-cols-[240px_1fr]">
        {/* Left File List */}
        <aside className="border-b-2 border-[#3B2314] bg-[#FFFDF5] p-3 md:border-r-2 md:border-b-0">
          <div className="mb-2 px-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#6E4730]">
            C / SabbaOS / Projects ({visibleStudies.length})
          </div>
          <div className="space-y-1.5">
            {visibleStudies.map((cs) => {
              const isSelected = selectedStudy?.id === cs.id;
              return (
                <button
                  key={cs.id}
                  type="button"
                  onClick={() => setSelectedId(cs.id)}
                  className={`flex w-full items-start gap-2.5 rounded-[5px] border-2 px-2.5 py-2 text-left transition-colors ${
                    isSelected
                      ? 'border-[#3B2314] bg-[#FFD15C] text-[#3B2314]'
                      : 'border-transparent bg-white text-[#3B2314] hover:border-[#3B2314]/40 hover:bg-[#FFE5D4]/60'
                  }`}
                >
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A3D]" />
                  <div className="min-w-0">
                    <div className="truncate font-mono text-xs font-bold">
                      {cs.fileName}
                    </div>
                    <div className="truncate text-xs text-[#6E4730]">
                      {cs.client}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Case Study Detail */}
        {selectedStudy && (
          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#3B2314]/15 pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#6E4730]">
                  <span className="font-bold text-[#FF8A3D]">
                    Case Study {selectedStudy.code}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{selectedStudy.client}</span>
                  <span aria-hidden="true">/</span>
                  <span className="tabular-nums">{selectedStudy.period}</span>
                </div>
                <h2 className="text-xl font-bold tracking-tight text-[#3B2314] sm:text-2xl [text-wrap:balance]">
                  {selectedStudy.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onOpenInBrowser(selectedStudy.browserPath)}
                className="y2k-bevel-btn inline-flex items-center gap-2 rounded-[5px] bg-[#FF7EB6] px-3.5 py-2 font-mono text-xs font-bold text-[#3B2314] whitespace-nowrap shrink-0"
              >
                <Globe className="h-3.5 w-3.5" />
                Open in Browser
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Key Result Strip */}
            <div className="rounded-[5px] border-2 border-[#3B2314] bg-[#FFD15C]/45 px-4 py-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6E4730]">
                Headline Outcome
              </div>
              <div className="mt-0.5 text-lg font-bold text-[#3B2314] tabular-nums">
                {selectedStudy.headlineMetric}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_1fr] items-start">
              <div className="space-y-4">
                <p className="text-[15px] leading-relaxed text-[#3B2314]">
                  {selectedStudy.summary}
                </p>

                <div className="space-y-2">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6E4730]">
                    Documented Outcomes
                  </h3>
                  <ul className="space-y-2">
                    {selectedStudy.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3B2314]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A3D] stroke-[2.5]" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 border-t border-[#3B2314]/15 pt-3">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6E4730]">
                    Core Deliverables
                  </h3>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {selectedStudy.deliverables.map((del) => (
                      <div
                        key={del}
                        className="font-mono text-xs font-bold text-[#3B2314]"
                      >
                        / {del}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <figure className="overflow-hidden rounded-[6px] border-2 border-[#3B2314] bg-[#FFF8E6]">
                {!failedImages[selectedStudy.id] ? (
                  <img
                    src={selectedStudy.image}
                    alt={selectedStudy.imageCaption}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [selectedStudy.id]: true,
                      }))
                    }
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center p-4 text-center font-mono text-xs">
                    {selectedStudy.title}
                  </div>
                )}
                <figcaption className="border-t-2 border-[#3B2314] bg-[#FFF8E6] px-3 py-2 text-xs text-[#6E4730]">
                  {selectedStudy.imageCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
