import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, Image as ImageIcon } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/portfolioData';

interface CameraRollAppProps {
  onOpenProject: (projectId: string) => void;
}

export const CameraRollApp: React.FC<CameraRollAppProps> = ({ onOpenProject }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const currentItem = GALLERY_ITEMS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
  };

  return (
    <div className="relative flex min-h-full flex-col bg-white text-[#3B2314]">
      {/* Viewer Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#3B2314] bg-[#FFF8E6] px-4 py-2">
        <div className="font-mono text-xs text-[#6E4730]">
          <span className="font-bold text-[#3B2314]">{currentItem.fileName}</span>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="tabular-nums">
            {activeIndex + 1} of {GALLERY_ITEMS.length}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous image"
            className="flex h-8 w-8 items-center justify-center rounded-[4px] border-2 border-[#3B2314] bg-white hover:bg-[#FFD15C]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next image"
            className="flex h-8 w-8 items-center justify-center rounded-[4px] border-2 border-[#3B2314] bg-white hover:bg-[#FFD15C]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex h-8 items-center gap-1.5 rounded-[4px] border-2 border-[#3B2314] bg-[#FFD15C] px-2.5 font-mono text-xs font-bold hover:bg-[#FF8A3D]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Zoom
          </button>
        </div>
      </div>

      {/* Main Photo Stage */}
      <div className="grid flex-1 grid-cols-1 gap-5 p-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col overflow-hidden rounded-[6px] border-2 border-[#3B2314] bg-[#FFFDF5]">
          <div className="relative flex flex-1 items-center justify-center bg-[#FFE5D4]/50 p-3">
            {!failed[currentItem.id] ? (
              <img
                src={currentItem.src}
                alt={currentItem.title}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailed((prev) => ({ ...prev, [currentItem.id]: true }))
                }
                className="max-h-[300px] w-full rounded-[4px] border border-[#3B2314]/25 object-contain"
              />
            ) : (
              <div className="flex h-56 w-full flex-col items-center justify-center gap-2 font-mono text-xs text-[#6E4730]">
                <ImageIcon className="h-8 w-8" />
                <span>{currentItem.title}</span>
              </div>
            )}
          </div>
          <div className="border-t-2 border-[#3B2314] bg-[#FFF8E6] px-4 py-3">
            <div className="font-mono text-xs text-[#6E4730]">
              {currentItem.category} / {currentItem.year}
            </div>
            <h2 className="mt-0.5 text-base font-bold text-[#3B2314]">
              {currentItem.title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#6E4730]">
              {currentItem.caption}
            </p>
            {currentItem.linkedProjectId && (
              <button
                type="button"
                onClick={() => onOpenProject(currentItem.linkedProjectId!)}
                className="mt-3 rounded-[4px] border-2 border-[#3B2314] bg-[#FF7EB6] px-3 py-1.5 font-mono text-xs font-bold text-[#3B2314] hover:bg-[#ff65a8]"
              >
                Open Related Case Study -&gt;
              </button>
            )}
          </div>
        </div>

        {/* Contact Sheet Grid */}
        <div className="space-y-2.5">
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#6E4730]">
            Contact Sheet
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {GALLERY_ITEMS.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`overflow-hidden rounded-[5px] border-2 text-left transition-colors ${
                    selected
                      ? 'border-[#3B2314] bg-[#FFD15C]'
                      : 'border-[#3B2314]/35 bg-white hover:border-[#3B2314]'
                  }`}
                >
                  {!failed[item.id] ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailed((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-[#FFE5D4] font-mono text-[10px]">
                      {item.fileName}
                    </div>
                  )}
                  <div className="truncate px-2 py-1.5 font-mono text-[11px] font-bold text-[#3B2314]">
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal inside Viewer */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full view of ${currentItem.title}`}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#3B2314]/75 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="y2k-window relative max-h-[90vh] max-w-3xl overflow-hidden rounded-[6px] bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-[#3B2314] bg-[#FFD15C] px-4 py-2">
              <span className="font-mono text-xs font-bold text-[#3B2314]">
                {currentItem.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close lightbox"
                className="flex h-7 w-7 items-center justify-center rounded-[3px] border-2 border-[#3B2314] bg-[#FF7EB6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-[#FFFDF5] p-4">
              <img
                src={currentItem.src}
                alt={currentItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />
              <p className="mt-3 text-sm text-[#3B2314]">{currentItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
