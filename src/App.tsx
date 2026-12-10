import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CONTACT_INFO,
  EXTRA_POPUP_ADS,
  INITIAL_POPUP_ADS,
} from './data/portfolioData';
import type { PopupAdItem, WindowId, WindowState } from './types/os';
import {
  BrowserPixelIcon,
  CameraPixelIcon,
  FolderPixelIcon,
  NotepadPixelIcon,
  SecretHeartPixelIcon,
} from './components/PixelIcons';
import { OsWindow } from './components/OsWindow';
import { AboutMeApp } from './components/apps/AboutMeApp';
import { ProjectsApp } from './components/apps/ProjectsApp';
import { WebBrowserApp } from './components/apps/WebBrowserApp';
import { CameraRollApp } from './components/apps/CameraRollApp';
import { DoNotOpenApp } from './components/apps/DoNotOpenApp';
import { ContactApp } from './components/apps/ContactApp';
import { PopupAd } from './components/PopupAd';
import { Taskbar } from './components/Taskbar';
import { AquariumBackdrop } from './components/AquariumBackdrop';
import { soundEngine } from './utils/soundEngine';

const INITIAL_WINDOWS: WindowState[] = [
  {
    id: 'about',
    title: 'About_Me.txt',
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 20,
    rect: { x: 158, y: 28, width: 760, height: 590 },
    accent: 'lemon',
  },
  {
    id: 'projects',
    title: 'Projects',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 18,
    rect: { x: 190, y: 46, width: 840, height: 590 },
    accent: 'tangerine',
  },
  {
    id: 'browser',
    title: 'Web_Browser.exe',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 17,
    rect: { x: 215, y: 36, width: 820, height: 595 },
    accent: 'lemon',
  },
  {
    id: 'camera',
    title: 'Camera_Roll',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 16,
    rect: { x: 235, y: 54, width: 780, height: 565 },
    accent: 'tangerine',
  },
  {
    id: 'secret',
    title: 'Do_Not_Open.exe',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 15,
    rect: { x: 270, y: 80, width: 620, height: 500 },
    accent: 'bubblegum',
  },
  {
    id: 'contact',
    title: 'Contact_Sabba.exe',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 19,
    rect: { x: 300, y: 65, width: 580, height: 560 },
    accent: 'bubblegum',
  },
];

const DESKTOP_ICONS: {
  id: WindowId;
  label: string;
  renderIcon: () => React.ReactNode;
}[] = [
  {
    id: 'about',
    label: 'About_Me.txt',
    renderIcon: () => <NotepadPixelIcon className="h-11 w-11" />,
  },
  {
    id: 'projects',
    label: 'Projects',
    renderIcon: () => <FolderPixelIcon className="h-11 w-11" />,
  },
  {
    id: 'browser',
    label: 'Web_Browser.exe',
    renderIcon: () => <BrowserPixelIcon className="h-11 w-11" />,
  },
  {
    id: 'camera',
    label: 'Camera_Roll',
    renderIcon: () => <CameraPixelIcon className="h-11 w-11" />,
  },
  {
    id: 'secret',
    label: 'Do_Not_Open.exe',
    renderIcon: () => <SecretHeartPixelIcon className="h-11 w-11" />,
  },
];

export default function App() {
  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const [activeWindowId, setActiveWindowId] = useState<WindowId | null>('about');
  const [topZ, setTopZ] = useState<number>(30);
  const [selectedIcon, setSelectedIcon] = useState<WindowId>('about');

  // App-specific deep-link states
  const [aboutTabKey, setAboutTabKey] = useState<{
    section: 'overview' | 'timeline';
    nonce: number;
  }>({ section: 'overview', nonce: 0 });
  const [selectedProjectId, setSelectedProjectId] = useState<string>('cs-01');
  const [browserPath, setBrowserPath] = useState<string>('sabba.os/youtube-380k');

  // 5 Pop-ups pop up one by one on load
  const [popups, setPopups] = useState<PopupAdItem[]>([]);
  const [popupZMap, setPopupZMap] = useState<Record<string, number>>({});
  const [spawnCursor, setSpawnCursor] = useState<number>(0);
  const [cleanView, setCleanView] = useState<boolean>(false);
  const [musicEnabled, setMusicEnabled] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const musicEnabledRef = useRef(musicEnabled);
  useEffect(() => {
    musicEnabledRef.current = musicEnabled;
  }, [musicEnabled]);

  // Unlock browser audio on first user interaction and start cozy lofi loop if enabled
  useEffect(() => {
    const unlockAndStart = async () => {
      if (!musicEnabledRef.current) return;
      await soundEngine.startLofi();
    };

    // Attempt once on load (works if browser permits autoplay)
    unlockAndStart();

    const handleFirstGesture = async () => {
      if (musicEnabledRef.current) {
        await soundEngine.startLofi();
      } else {
        await soundEngine.unlock();
      }
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture);
    window.addEventListener('keydown', handleFirstGesture);

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      soundEngine.stopLofi();
    };
  }, []);

  // Cascade 5 distinct pop-up ads one by one on initial load with pop-up chime
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      return;
    }

    const timers = INITIAL_POPUP_ADS.map((ad, index) =>
      window.setTimeout(() => {
        const xOffset = index % 2 === 0 ? 316 : 368;
        const xBase = Math.max(24, window.innerWidth - xOffset);
        const yBase = 18 + index * 116;

        setPopups((prev) => {
          if (prev.some((p) => p.id === ad.id)) return prev;
          return [
            ...prev,
            {
              ...ad,
              position: { x: xBase, y: yBase },
            },
          ];
        });
        setPopupZMap((prev) => ({ ...prev, [ad.id]: 500 + index }));
        soundEngine.playPopupChime(musicEnabledRef.current);
      }, 320 + index * 580)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  const copyEmailToClipboard = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
    } catch {
      // Clipboard fallback ignored if blocked
    }
    showToast(`Copied ${CONTACT_INFO.email}`);
  }, [showToast]);

  const openOrFocusWindow = useCallback((id: WindowId) => {
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) =>
        prev.map((win) =>
          win.id === id
            ? { ...win, isOpen: true, isMinimized: false, zIndex: nextZ }
            : win
        )
      );
      return nextZ;
    });
    setActiveWindowId(id);
    setSelectedIcon(id);
  }, []);

  const handleTaskbarWindowClick = useCallback(
    (id: WindowId) => {
      const target = windows.find((w) => w.id === id);
      if (!target) return;
      if (!target.isOpen || target.isMinimized || activeWindowId !== id) {
        openOrFocusWindow(id);
      } else {
        setWindows((prev) =>
          prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
        );
        setActiveWindowId(null);
      }
    },
    [windows, activeWindowId, openOrFocusWindow]
  );

  const handleCloseWindow = useCallback((id: WindowId) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isOpen: false, isMaximized: false } : w
      )
    );
    setActiveWindowId((curr) => (curr === id ? null : curr));
  }, []);

  const handleMinimizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
    setActiveWindowId((curr) => (curr === id ? null : curr));
  }, []);

  const handleToggleMaximize = useCallback((id: WindowId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
    );
  }, []);

  const handleMoveWindow = useCallback((id: WindowId, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, rect: { ...w.rect, x, y } } : w
      )
    );
  }, []);

  const handleOpenInBrowser = useCallback(
    (path: string) => {
      setBrowserPath(path);
      openOrFocusWindow('browser');
    },
    [openOrFocusWindow]
  );

  const handleOpenProject = useCallback(
    (projectId: string) => {
      setSelectedProjectId(projectId);
      openOrFocusWindow('projects');
    },
    [openOrFocusWindow]
  );

  const handleOpenTimeline = useCallback(() => {
    setAboutTabKey((prev) => ({ section: 'timeline', nonce: prev.nonce + 1 }));
    openOrFocusWindow('about');
  }, [openOrFocusWindow]);

  const handleClosePopup = useCallback((id: string) => {
    setPopups((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const handleCloseAllPopups = useCallback(() => {
    setPopups([]);
  }, []);

  const handleToggleCleanView = useCallback(() => {
    setCleanView((prev) => {
      const next = !prev;
      if (next) {
        setPopups([]);
      }
      return next;
    });
  }, []);

  const handleToggleMusic = useCallback(async () => {
    if (musicEnabled) {
      soundEngine.stopLofi();
      setMusicEnabled(false);
    } else {
      setMusicEnabled(true);
      await soundEngine.startLofi();
    }
  }, [musicEnabled]);

  const handleSpawnAd = useCallback(() => {
    setCleanView(false);
    const allTemplates = [...INITIAL_POPUP_ADS, ...EXTRA_POPUP_ADS];
    setPopups((prev) => {
      const notYetVisible = allTemplates.find(
        (template) => !prev.some((existing) => existing.id.startsWith(template.id))
      );
      const source =
        notYetVisible ||
        allTemplates[(spawnCursor + prev.length) % allTemplates.length];
      const uniqueId = `${source.id}-${Date.now()}`;
      const offset = (prev.length % 5) * 26;
      const xBase =
        typeof window !== 'undefined'
          ? Math.max(24, window.innerWidth - 325 - offset)
          : 920;
      const yBase = 28 + offset * 2;
      const nextAd: PopupAdItem = {
        ...source,
        id: uniqueId,
        position: { x: xBase, y: yBase },
      };
      setPopupZMap((zMap) => ({ ...zMap, [uniqueId]: 600 + prev.length }));
      return [...prev, nextAd];
    });
    soundEngine.playPopupChime(musicEnabled);
    setSpawnCursor((c) => c + 1);
  }, [spawnCursor, musicEnabled]);

  const handlePopupAction = useCallback(
    (actionType: PopupAdItem['actionType']) => {
      if (actionType === 'contact') {
        openOrFocusWindow('contact');
      } else if (actionType === 'projects') {
        openOrFocusWindow('projects');
      } else if (actionType === 'case-study-01') {
        handleOpenInBrowser('sabba.os/youtube-380k');
      } else if (actionType === 'case-study-04') {
        handleOpenProject('cs-04');
      } else if (actionType === 'case-study-05') {
        handleOpenProject('cs-05');
      }
    },
    [openOrFocusWindow, handleOpenInBrowser, handleOpenProject]
  );

  const handleMovePopup = useCallback((id: string, x: number, y: number) => {
    setPopups((prev) =>
      prev.map((p) => (p.id === id ? { ...p, position: { x, y } } : p))
    );
  }, []);

  const handleFocusPopup = useCallback((id: string) => {
    setPopupZMap((prev) => {
      const highest = Math.max(600, ...Object.values(prev));
      return { ...prev, [id]: highest + 1 };
    });
  }, []);

  return (
    <div className="y2k-wallpaper relative h-screen w-screen overflow-hidden select-none">
      <AquariumBackdrop />

      {/* Desktop Workspace */}
      <main
        aria-label="SabbaOS 2000 Desktop"
        className="relative z-10 h-[calc(100vh-52px)] w-full p-3 sm:p-5"
      >
        {/* Left-Column Desktop Icons */}
        <nav
          aria-label="Desktop Applications"
          className="flex flex-col items-start gap-3 sm:gap-4"
        >
          {DESKTOP_ICONS.map((icon) => {
            const isSelected = selectedIcon === icon.id;
            return (
              <button
                key={icon.id}
                type="button"
                onClick={() => openOrFocusWindow(icon.id)}
                className={`group flex w-[112px] flex-col items-center gap-1.5 rounded-[6px] p-2 text-center transition-colors ${
                  isSelected
                    ? 'bg-[#FFD15C]/70 outline-2 outline-dashed outline-[#3B2314]'
                    : 'hover:bg-[#FFE5D4]/80'
                }`}
              >
                <div className="transition-transform duration-150 group-hover:-translate-y-0.5">
                  {icon.renderIcon()}
                </div>
                <span className="rounded-[3px] bg-white/90 px-1.5 py-0.5 font-mono text-[11px] font-bold leading-tight text-[#3B2314] border border-[#3B2314]/35">
                  {icon.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Application Windows */}
        {windows.map((win) => (
          <OsWindow
            key={win.id}
            windowState={win}
            isActive={activeWindowId === win.id}
            onFocus={() => openOrFocusWindow(win.id)}
            onClose={() => handleCloseWindow(win.id)}
            onMinimize={() => handleMinimizeWindow(win.id)}
            onToggleMaximize={() => handleToggleMaximize(win.id)}
            onMove={(x, y) => handleMoveWindow(win.id, x, y)}
          >
            {win.id === 'about' && (
              <AboutMeApp
                key={aboutTabKey.nonce}
                initialSection={aboutTabKey.section}
                onOpenProjects={() => openOrFocusWindow('projects')}
                onOpenContact={() => openOrFocusWindow('contact')}
              />
            )}
            {win.id === 'projects' && (
              <ProjectsApp
                key={selectedProjectId}
                initialProjectId={selectedProjectId}
                onOpenInBrowser={handleOpenInBrowser}
              />
            )}
            {win.id === 'browser' && (
              <WebBrowserApp
                requestedPath={browserPath}
                onOpenContact={() => openOrFocusWindow('contact')}
              />
            )}
            {win.id === 'camera' && (
              <CameraRollApp onOpenProject={handleOpenProject} />
            )}
            {win.id === 'secret' && (
              <DoNotOpenApp
                onOpenContact={() => openOrFocusWindow('contact')}
                onCopyEmail={copyEmailToClipboard}
              />
            )}
            {win.id === 'contact' && (
              <ContactApp onCopyEmail={copyEmailToClipboard} />
            )}
          </OsWindow>
        ))}

        {/* 5 Playful Y2K Pop-Up Ads (cascading one by one on load, hidden in Clean View) */}
        {!cleanView &&
          popups.map((ad) => (
            <PopupAd
              key={ad.id}
              ad={ad}
              zIndex={popupZMap[ad.id] || 500}
              onFocus={() => handleFocusPopup(ad.id)}
              onClose={handleClosePopup}
              onMove={handleMovePopup}
              onAction={handlePopupAction}
            />
          ))}

        {/* Toast feedback for email copy */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed right-4 bottom-16 z-[9500] rounded-[5px] border-2 border-[#3B2314] bg-[#FFD15C] px-4 py-2 font-mono text-xs font-bold text-[#3B2314] shadow-[4px_4px_0px_#3B2314]"
          >
            {toastMessage}
          </div>
        )}
      </main>

      {/* Bottom Taskbar */}
      <Taskbar
        windows={windows}
        activeWindowId={activeWindowId}
        popupCount={popups.length}
        cleanView={cleanView}
        musicEnabled={musicEnabled}
        onSelectWindow={handleTaskbarWindowClick}
        onOpenAboutTimeline={handleOpenTimeline}
        onCloseAllPopups={handleCloseAllPopups}
        onSpawnAd={handleSpawnAd}
        onToggleCleanView={handleToggleCleanView}
        onToggleMusic={handleToggleMusic}
        onCopyEmail={copyEmailToClipboard}
      />
    </div>
  );
}
