import React, { useEffect, useRef, useState } from 'react';
import {
  Folder,
  Globe,
  FileText,
  Camera,
  Mail,
  ExternalLink,
  Copy,
  Check,
  Sparkles,
  X,
  Eye,
  Clock,
  Music,
  VolumeX,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import type { WindowId, WindowState } from '../types/os';
import { SunStartLogo } from './PixelIcons';

interface TaskbarProps {
  windows: WindowState[];
  activeWindowId: WindowId | null;
  popupCount: number;
  cleanView: boolean;
  musicEnabled: boolean;
  onSelectWindow: (id: WindowId) => void;
  onOpenAboutTimeline: () => void;
  onCloseAllPopups: () => void;
  onSpawnAd: () => void;
  onToggleCleanView: () => void;
  onToggleMusic: () => void;
  onCopyEmail: () => void;
}

function formatHongKongTime(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Hong_Kong',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const hour = parts.find((p) => p.type === 'hour')?.value || '12';
    const minute = parts.find((p) => p.type === 'minute')?.value || '00';
    return `${hour}.${minute} HKT`;
  } catch {
    return '12.00 HKT';
  }
}

export const Taskbar: React.FC<TaskbarProps> = ({
  windows,
  activeWindowId,
  popupCount,
  cleanView,
  musicEnabled,
  onSelectWindow,
  onOpenAboutTimeline,
  onCloseAllPopups,
  onSpawnAd,
  onToggleCleanView,
  onToggleMusic,
  onCopyEmail,
}) => {
  const [startOpen, setStartOpen] = useState(false);
  const [copiedTray, setCopiedTray] = useState(false);
  const [hkTime, setHkTime] = useState<string>(() => formatHongKongTime());
  const startMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHkTime(formatHongKongTime());
    }, 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        startOpen &&
        startMenuRef.current &&
        !startMenuRef.current.contains(e.target as Node)
      ) {
        setStartOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [startOpen]);

  const openWindows = windows.filter((w) => w.isOpen);

  const handleTrayCopy = () => {
    onCopyEmail();
    setCopiedTray(true);
    window.setTimeout(() => setCopiedTray(false), 2000);
  };

  return (
    <footer
      aria-label="SabbaOS Taskbar"
      className="fixed inset-x-0 bottom-0 z-[9000] flex h-13 items-center justify-between gap-2 border-t-2 border-[#3B2314] bg-[#FFD15C] px-2.5 sm:px-3"
    >
      {/* Left Start Button & Popover */}
      <div className="relative flex shrink-0 items-center" ref={startMenuRef}>
        <button
          type="button"
          onClick={() => setStartOpen((prev) => !prev)}
          aria-expanded={startOpen}
          className={`y2k-bevel-btn inline-flex h-9 items-center gap-2 rounded-[5px] px-3 font-mono text-xs font-bold text-[#3B2314] whitespace-nowrap shrink-0 ${
            startOpen ? 'bg-[#FF7EB6]' : 'bg-[#FF8A3D]'
          }`}
        >
          <SunStartLogo className="h-4 w-4" />
          <span>Start</span>
        </button>

        {startOpen && (
          <nav
            aria-label="Start Menu"
            className="y2k-window absolute bottom-12 left-0 w-72 overflow-hidden rounded-[6px] bg-white"
          >
            <div className="flex items-center justify-between border-b-2 border-[#3B2314] bg-[#FF8A3D] px-3.5 py-2.5">
              <div>
                <div className="font-mono text-xs font-bold text-[#3B2314]">
                  SabbaOS 2000
                </div>
                <div className="text-xs text-[#3B2314]">
                  Sabba Irfan / Hong Kong
                </div>
              </div>
              <SunStartLogo className="h-6 w-6" />
            </div>

            <div className="p-2 space-y-1">
              <button
                type="button"
                onClick={() => {
                  onSelectWindow('projects');
                  setStartOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-[4px] px-3 py-2 text-left font-mono text-xs font-bold text-[#3B2314] hover:bg-[#FFD15C]"
              >
                <Folder className="h-4 w-4 text-[#FF8A3D]" />
                Projects (5 Case Studies)
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectWindow('browser');
                  setStartOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-[4px] px-3 py-2 text-left font-mono text-xs font-bold text-[#3B2314] hover:bg-[#FFD15C]"
              >
                <Globe className="h-4 w-4 text-[#FF7EB6]" />
                Web_Browser.exe
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenAboutTimeline();
                  setStartOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-[4px] px-3 py-2 text-left font-mono text-xs font-bold text-[#3B2314] hover:bg-[#FFD15C]"
              >
                <Clock className="h-4 w-4 text-[#3B2314]" />
                Career Timeline (2020-2026)
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectWindow('about');
                  setStartOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-[4px] px-3 py-2 text-left font-mono text-xs font-bold text-[#3B2314] hover:bg-[#FFD15C]"
              >
                <FileText className="h-4 w-4 text-[#FF8A3D]" />
                About_Me.txt
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectWindow('camera');
                  setStartOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-[4px] px-3 py-2 text-left font-mono text-xs font-bold text-[#3B2314] hover:bg-[#FFD15C]"
              >
                <Camera className="h-4 w-4 text-[#3B2314]" />
                Camera_Roll
              </button>

              <div className="my-1 border-t border-[#3B2314]/20" />

              <a
                href={CONTACT_INFO.linkedinHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => setStartOpen(false)}
                className="flex w-full items-center justify-between rounded-[4px] px-3 py-2 font-mono text-xs font-bold text-[#3B2314] hover:bg-[#FFE5D4]"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#6E4730]" />
              </a>

              <a
                href={CONTACT_INFO.clippingsHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => setStartOpen(false)}
                className="flex w-full items-center justify-between rounded-[4px] px-3 py-2 font-mono text-xs font-bold text-[#3B2314] hover:bg-[#FFE5D4]"
              >
                <span>Clippings</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#6E4730]" />
              </a>

              <button
                type="button"
                onClick={() => {
                  onSelectWindow('contact');
                  setStartOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-[4px] border-2 border-[#3B2314] bg-[#FF7EB6] px-3 py-2 text-left font-mono text-xs font-bold text-[#3B2314] hover:bg-[#ff66a8]"
              >
                <Mail className="h-4 w-4" />
                Contact Sabba
              </button>
            </div>
          </nav>
        )}
      </div>

      {/* Middle Open Window Tabs */}
      <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto px-1">
        {openWindows.map((win) => {
          const isCurrent = activeWindowId === win.id && !win.isMinimized;
          return (
            <button
              key={win.id}
              type="button"
              onClick={() => onSelectWindow(win.id)}
              className={`h-9 max-w-[180px] truncate rounded-[4px] border-2 border-[#3B2314] px-2.5 font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                isCurrent
                  ? 'bg-[#FF7EB6] text-[#3B2314]'
                  : win.isMinimized
                  ? 'bg-[#FFE5D4] text-[#6E4730] hover:bg-white'
                  : 'bg-white text-[#3B2314] hover:bg-[#FFF8E6]'
              }`}
            >
              {win.title}
            </button>
          );
        })}
      </div>

      {/* Right System Tray & Recruiter Quick Controls */}
      <div className="flex shrink-0 items-center gap-1.5">
        {popupCount > 0 && (
          <button
            type="button"
            onClick={onCloseAllPopups}
            className="y2k-bevel-btn inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-[#3B2314] px-2.5 font-mono text-xs font-bold text-[#FFFDF5] hover:bg-[#52321e] whitespace-nowrap shrink-0"
          >
            <span>Close All Pop-Ups</span>
            <span className="inline-flex items-center justify-center rounded-[2px] bg-[#FF7EB6] px-1 text-[10px] text-[#3B2314]">
              <X className="h-3 w-3 stroke-[3]" />
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={onToggleMusic}
          aria-pressed={musicEnabled}
          title={musicEnabled ? 'Mute lofi music and pop-up sounds' : 'Play cozy lofi music'}
          className={`inline-flex h-9 items-center gap-1.5 rounded-[4px] border-2 border-[#3B2314] px-2.5 font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
            musicEnabled
              ? 'bg-[#FF7EB6] text-[#3B2314]'
              : 'bg-[#FFFDF5] text-[#3B2314] hover:bg-[#FFE5D4]'
          }`}
        >
          {musicEnabled ? (
            <>
              <Music className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lofi On</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lofi Off</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleCleanView}
          aria-pressed={cleanView}
          title="Toggle Clean View"
          className={`hidden sm:inline-flex h-9 items-center gap-1.5 rounded-[4px] border-2 border-[#3B2314] px-2.5 font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
            cleanView
              ? 'bg-[#FF7EB6] text-[#3B2314]'
              : 'bg-[#FFFDF5] text-[#3B2314] hover:bg-[#FFE5D4]'
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Clean View</span>
        </button>

        <button
          type="button"
          onClick={onSpawnAd}
          title="Spawn retro pop-up ad"
          className="hidden md:inline-flex h-9 items-center gap-1 rounded-[4px] border-2 border-[#3B2314] bg-[#FFE5D4] px-2.5 font-mono text-xs font-bold text-[#3B2314] hover:bg-[#FF8A3D] whitespace-nowrap shrink-0 transition-colors"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Spawn Ad</span>
        </button>

        <button
          type="button"
          onClick={handleTrayCopy}
          title={`Copy ${CONTACT_INFO.email}`}
          aria-label={`Copy ${CONTACT_INFO.email}`}
          className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border-2 border-[#3B2314] bg-white px-2.5 font-mono text-xs font-bold text-[#3B2314] hover:bg-[#FFE5D4] whitespace-nowrap shrink-0"
        >
          {copiedTray ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#FF8A3D]" />
              <span className="hidden lg:inline">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">{CONTACT_INFO.email}</span>
            </>
          )}
        </button>

        <div
          aria-label="Hong Kong Local Time"
          className="flex h-9 items-center rounded-[4px] border-2 border-[#3B2314] bg-[#FFFDF5] px-2.5 font-mono text-xs font-bold text-[#3B2314] tabular-nums whitespace-nowrap shrink-0"
        >
          {hkTime}
        </div>
      </div>
    </footer>
  );
};
