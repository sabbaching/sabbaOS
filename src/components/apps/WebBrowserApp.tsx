import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Bookmark,
  ExternalLink,
  Check,
} from 'lucide-react';
import {
  BROWSER_BOOKMARKS,
  CASE_STUDIES,
  CONTACT_INFO,
  PRESS_OUTLETS,
} from '../../data/portfolioData';

interface WebBrowserAppProps {
  requestedPath?: string;
  onOpenContact: () => void;
}

export const WebBrowserApp: React.FC<WebBrowserAppProps> = ({
  requestedPath,
  onOpenContact,
}) => {
  const [history, setHistory] = useState<string[]>([
    requestedPath || BROWSER_BOOKMARKS[0].path,
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const [addressInput, setAddressInput] = useState<string>(
    requestedPath || BROWSER_BOOKMARKS[0].path
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (requestedPath && requestedPath !== history[historyIndex]) {
      const next = [...history.slice(0, historyIndex + 1), requestedPath];
      setHistory(next);
      setHistoryIndex(next.length - 1);
      setAddressInput(requestedPath);
    }
  }, [requestedPath]);

  const currentPath = history[historyIndex];

  const navigateTo = (path: string) => {
    const clean = path.trim().replace(/^https?:\/\//i, '').replace(/^sabba:\/\//i, 'sabba.os/');
    const matched =
      BROWSER_BOOKMARKS.find((b) => b.path === clean)?.path ||
      BROWSER_BOOKMARKS[0].path;
    if (matched === currentPath) {
      setAddressInput(matched);
      return;
    }
    const next = [...history.slice(0, historyIndex + 1), matched];
    setHistory(next);
    setHistoryIndex(next.length - 1);
    setAddressInput(matched);
  };

  const handleBack = () => {
    if (historyIndex > 0) {
      const idx = historyIndex - 1;
      setHistoryIndex(idx);
      setAddressInput(history[idx]);
    }
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      const idx = historyIndex + 1;
      setHistoryIndex(idx);
      setAddressInput(history[idx]);
    }
  };

  const handleReload = () => {
    setAddressInput(currentPath);
  };

  const renderPageContent = () => {
    if (currentPath === 'sabba.os/youtube-380k') {
      const cs = CASE_STUDIES[0];
      return (
        <article className="space-y-6">
          <div className="rounded-[6px] border-2 border-[#3B2314] bg-[#FFD15C] p-6">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#3B2314]">
              Case Study 01 / Executive Video & LinkedIn
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#3B2314] sm:text-3xl [text-wrap:balance]">
              {cs.title} / {cs.client}
            </h1>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#3B2314]">
              {cs.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[6px] border-2 border-[#3B2314] bg-[#FFF8E6] p-4">
              <div className="font-mono text-xs font-bold text-[#6E4730]">
                Digital China YouTube
              </div>
              <div className="mt-1 text-2xl font-bold text-[#3B2314] tabular-nums">
                9,000 -&gt; 380,000
              </div>
              <div className="mt-1 text-sm text-[#6E4730]">
                Subscribers gained in two years through weekly structured programming.
              </div>
            </div>
            <div className="rounded-[6px] border-2 border-[#3B2314] bg-[#FFE5D4] p-4">
              <div className="font-mono text-xs font-bold text-[#6E4730]">
                LinkedIn Executive Growth
              </div>
              <div className="mt-1 text-2xl font-bold text-[#3B2314] tabular-nums">
                59,000 -&gt; 100,000
              </div>
              <div className="mt-1 text-sm text-[#6E4730]">
                Followers reached via daily editorial calendar and narrative positioning.
              </div>
            </div>
          </div>

          <ul className="space-y-2.5 border-t border-[#3B2314]/15 pt-4">
            {cs.outcomes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A3D] stroke-[2.5]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      );
    }

    if (currentPath === 'sabba.os/books-and-reports') {
      const cs = CASE_STUDIES[1];
      return (
        <article className="space-y-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-[1.2fr_1fr] items-stretch">
            <div className="flex flex-col justify-between rounded-[6px] border-2 border-[#3B2314] bg-[#FFE5D4] p-6">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#6E4730]">
                  Case Study 02 / Flagship Publishing
                </div>
                <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#3B2314] sm:text-3xl [text-wrap:balance]">
                  {cs.title}
                </h1>
                <p className="mt-3 text-[15px] leading-relaxed text-[#3B2314]">
                  {cs.summary}
                </p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t-2 border-[#3B2314] pt-4">
                <div>
                  <div className="font-mono text-xs text-[#6E4730]">China Mega Report</div>
                  <div className="text-xl font-bold tabular-nums">18,000+ Downloads</div>
                </div>
                <div>
                  <div className="font-mono text-xs text-[#6E4730]">Edited Books</div>
                  <div className="text-xl font-bold tabular-nums">3 Amazon Bestsellers</div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[6px] border-2 border-[#3B2314] bg-[#FFF8E6]">
              {!failedImages['cs-02'] ? (
                <img
                  src={cs.image}
                  alt={cs.imageCaption}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((p) => ({ ...p, 'cs-02': true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[200px] items-center justify-center font-mono text-xs">
                  {cs.title}
                </div>
              )}
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {cs.outcomes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-[5px] border border-[#3B2314]/25 bg-[#FFFDF5] p-3.5 text-sm leading-relaxed"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A3D] stroke-[2.5]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      );
    }

    if (currentPath === 'sabba.os/web-ux') {
      const csWeb = CASE_STUDIES[2];
      const csChateau = CASE_STUDIES[3];
      return (
        <article className="space-y-6">
          <div className="rounded-[6px] border-2 border-[#3B2314] bg-[#FFF8E6] p-6">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF8A3D]">
              Case Studies 03 & 04 / Web Ecosystems & UX Copy
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#3B2314] [text-wrap:balance]">
              Search-Led Web Architecture & Hospitality Conversion Copy
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-[6px] border-2 border-[#3B2314] bg-white p-5 space-y-3">
              <div className="font-mono text-xs font-bold text-[#6E4730]">
                03 / {csWeb.client}
              </div>
              <h2 className="text-lg font-bold text-[#3B2314]">{csWeb.title}</h2>
              <p className="text-sm leading-relaxed text-[#3B2314]">{csWeb.summary}</p>
              <div className="border-t border-[#3B2314]/15 pt-3 font-mono text-xs font-bold text-[#FF8A3D] tabular-nums">
                15,000+ MailerLite subscribers / 2024 3-site relaunch
              </div>
            </div>

            <div className="rounded-[6px] border-2 border-[#3B2314] bg-white p-5 space-y-3">
              <div className="font-mono text-xs font-bold text-[#6E4730]">
                04 / {csChateau.client}
              </div>
              <h2 className="text-lg font-bold text-[#3B2314]">{csChateau.title}</h2>
              <p className="text-sm leading-relaxed text-[#3B2314]">{csChateau.summary}</p>
              <div className="border-t border-[#3B2314]/15 pt-3 font-mono text-xs font-bold text-[#FF7EB6] tabular-nums">
                5 qualified leads generated in week one
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[6px] border-2 border-[#3B2314] bg-[#FFF8E6]">
            {!failedImages['cs-04'] ? (
              <img
                src={csChateau.image}
                alt={csChateau.imageCaption}
                referrerPolicy="no-referrer"
                onError={() => setFailedImages((p) => ({ ...p, 'cs-04': true }))}
                className="h-56 w-full object-cover"
              />
            ) : (
              <div className="flex h-48 items-center justify-center font-mono text-xs">
                {csChateau.client}
              </div>
            )}
          </div>
        </article>
      );
    }

    if (currentPath === 'sabba.os/global-pr') {
      const cs = CASE_STUDIES[4];
      return (
        <article className="space-y-6">
          <div className="rounded-[6px] border-2 border-[#3B2314] bg-[#FF8A3D] p-6 text-[#3B2314]">
            <div className="font-mono text-xs font-bold uppercase tracking-wider">
              Case Study 05 / Regulated Global PR & Content Ops
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl [text-wrap:balance]">
              {cs.title}
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed">{cs.summary}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-[6px] border-2 border-[#3B2314] bg-[#FFF8E6] p-4">
              <div className="font-mono text-xs text-[#6E4730]">Publishing Footprint</div>
              <div className="mt-1 text-2xl font-bold tabular-nums">22 Languages</div>
            </div>
            <div className="rounded-[6px] border-2 border-[#3B2314] bg-[#FFF8E6] p-4">
              <div className="font-mono text-xs text-[#6E4730]">Monthly Cadence</div>
              <div className="mt-1 text-2xl font-bold tabular-nums">43 Master Assets</div>
            </div>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#6E4730]">
              International Media Placements
            </h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PRESS_OUTLETS.map((outlet) => (
                <div
                  key={outlet}
                  className="rounded-[4px] border-2 border-[#3B2314] bg-white px-3 py-2 font-mono text-xs font-bold text-[#3B2314]"
                >
                  {outlet}
                </div>
              ))}
            </div>
          </div>
        </article>
      );
    }

    // sabba.os/clippings
    return (
      <article className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border-2 border-[#3B2314] bg-[#FF7EB6] p-6">
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#3B2314]">
              Verified Archive / Journalism & Bylines
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#3B2314]">
              Published Clippings & Press Index
            </h1>
          </div>
          <a
            href={CONTACT_INFO.clippingsHref}
            target="_blank"
            rel="noreferrer"
            className="y2k-bevel-btn inline-flex items-center gap-2 rounded-[5px] bg-[#FFFDF5] px-4 py-2 font-mono text-xs font-bold text-[#3B2314] whitespace-nowrap shrink-0"
          >
            Visit {CONTACT_INFO.clippingsLabel}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PRESS_OUTLETS.map((outlet) => (
            <div
              key={outlet}
              className="flex items-center justify-between rounded-[5px] border-2 border-[#3B2314] bg-[#FFF8E6] px-4 py-3"
            >
              <div>
                <div className="font-bold text-[#3B2314]">{outlet}</div>
                <div className="font-mono text-xs text-[#6E4730]">
                  Executive PR / Reported Feature
                </div>
              </div>
              <span className="font-mono text-xs font-bold text-[#FF8A3D]">Placed</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#3B2314] pt-4">
          <div className="text-sm text-[#6E4730]">
            Looking for full PDF samples or bespoke writing tests?
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="y2k-bevel-btn rounded-[5px] bg-[#FFD15C] px-4 py-2 font-mono text-xs font-bold text-[#3B2314]"
          >
            Request Portfolio Deck -&gt;
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="flex min-h-full flex-col bg-white text-[#3B2314]">
      {/* Y2K Browser Controls */}
      <div className="flex flex-wrap items-center gap-2 border-b-2 border-[#3B2314] bg-[#FFF8E6] px-3 py-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleBack}
            disabled={historyIndex === 0}
            aria-label="Back"
            className="flex h-8 w-8 items-center justify-center rounded-[4px] border-2 border-[#3B2314] bg-white disabled:opacity-40 hover:bg-[#FFD15C]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleForward}
            disabled={historyIndex >= history.length - 1}
            aria-label="Forward"
            className="flex h-8 w-8 items-center justify-center rounded-[4px] border-2 border-[#3B2314] bg-white disabled:opacity-40 hover:bg-[#FFD15C]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleReload}
            aria-label="Reload page"
            className="flex h-8 w-8 items-center justify-center rounded-[4px] border-2 border-[#3B2314] bg-white hover:bg-[#FFD15C]"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigateTo(addressInput);
          }}
          className="flex flex-1 min-w-[200px] items-center gap-2"
        >
          <input
            type="text"
            aria-label="Browser address bar"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            className="h-8 flex-1 rounded-[4px] border-2 border-[#3B2314] bg-white px-3 font-mono text-xs text-[#3B2314]"
          />
          <button
            type="submit"
            className="h-8 rounded-[4px] border-2 border-[#3B2314] bg-[#FF8A3D] px-3 font-mono text-xs font-bold text-[#3B2314] hover:bg-[#FFD15C]"
          >
            Go
          </button>
        </form>
      </div>

      {/* Bookmarks Toolbar */}
      <div className="flex flex-wrap items-center gap-1.5 border-b-2 border-[#3B2314] bg-[#FFE5D4] px-3 py-1.5">
        <span className="inline-flex items-center gap-1 pr-1 font-mono text-[11px] font-bold text-[#6E4730]">
          <Bookmark className="h-3 w-3" />
          Bookmarks
        </span>
        {BROWSER_BOOKMARKS.map((bm) => {
          const active = currentPath === bm.path;
          return (
            <button
              key={bm.path}
              type="button"
              onClick={() => navigateTo(bm.path)}
              className={`rounded-[4px] border border-[#3B2314] px-2.5 py-1 font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#FF7EB6] text-[#3B2314]'
                  : 'bg-white text-[#3B2314] hover:bg-[#FFD15C]'
              }`}
            >
              {bm.label}
            </button>
          );
        })}
      </div>

      {/* Webpage Viewport */}
      <div className="flex-1 bg-white p-5 sm:p-6">{renderPageContent()}</div>
    </div>
  );
};
