import React, { useEffect, useRef } from 'react';
import { Minus, Square, Copy, X } from 'lucide-react';
import type { WindowState } from '../types/os';

interface OsWindowProps {
  windowState: WindowState;
  isActive: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onMove: (x: number, y: number) => void;
  children: React.ReactNode;
}

const ACCENT_TITLE_BAR: Record<WindowState['accent'], string> = {
  tangerine: 'bg-[#FF8A3D] text-[#3B2314]',
  lemon: 'bg-[#FFD15C] text-[#3B2314]',
  bubblegum: 'bg-[#FF7EB6] text-[#3B2314]',
};

export const OsWindow: React.FC<OsWindowProps> = ({
  windowState,
  isActive,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}) => {
  const dragOffsetRef = useRef<{ dx: number; dy: number; dragging: boolean }>({
    dx: 0,
    dy: 0,
    dragging: false,
  });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragOffsetRef.current.dragging) return;
      const maxX = Math.max(12, window.innerWidth - 240);
      const maxY = Math.max(12, window.innerHeight - 120);
      const nextX = Math.min(Math.max(8, e.clientX - dragOffsetRef.current.dx), maxX);
      const nextY = Math.min(Math.max(8, e.clientY - dragOffsetRef.current.dy), maxY);
      onMove(nextX, nextY);
    };

    const handlePointerUp = () => {
      dragOffsetRef.current.dragging = false;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [onMove]);

  if (!windowState.isOpen || windowState.isMinimized) {
    return null;
  }

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    if (windowState.isMaximized || window.innerWidth < 768) return;
    dragOffsetRef.current = {
      dx: e.clientX - windowState.rect.x,
      dy: e.clientY - windowState.rect.y,
      dragging: true,
    };
  };

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const isFull = windowState.isMaximized || isMobile;

  const positionStyle: React.CSSProperties = isFull
    ? {
        left: 8,
        top: 8,
        width: 'calc(100vw - 16px)',
        height: 'calc(100vh - 68px)',
        zIndex: windowState.zIndex,
      }
    : {
        left: windowState.rect.x,
        top: windowState.rect.y,
        width: Math.min(windowState.rect.width, window.innerWidth - 24),
        height: Math.min(windowState.rect.height, window.innerHeight - 76),
        zIndex: windowState.zIndex,
      };

  return (
    <section
      aria-label={windowState.title}
      onPointerDown={onFocus}
      style={positionStyle}
      className={`fixed flex flex-col overflow-hidden rounded-[6px] transition-shadow duration-150 ${
        isActive ? 'y2k-window' : 'y2k-window-inactive'
      }`}
    >
      {/* Title Bar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={onToggleMaximize}
        className={`flex h-10 shrink-0 select-none items-center justify-between gap-3 border-b-2 border-[#3B2314] px-3 ${
          isActive ? ACCENT_TITLE_BAR[windowState.accent] : 'bg-[#FFE5D4] text-[#3B2314]'
        } ${isFull ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'}`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
            <span className="h-2.5 w-2.5 border border-[#3B2314] bg-[#FFFDF5]" />
            <span className="h-2.5 w-2.5 border border-[#3B2314] bg-[#FFD15C]" />
          </div>
          <span className="truncate font-mono text-xs font-bold tracking-tight sm:text-sm">
            {windowState.title}
          </span>
        </div>

        {/* Window Controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onMinimize}
            title="Minimise"
            aria-label={`Minimise ${windowState.title}`}
            className="flex h-6 w-6 items-center justify-center rounded-[3px] border-2 border-[#3B2314] bg-[#FFFDF5] text-[#3B2314] hover:bg-[#FFD15C] transition-colors"
          >
            <Minus className="h-3.5 w-3.5 stroke-[2.5]" />
          </button>
          <button
            type="button"
            onClick={onToggleMaximize}
            title={windowState.isMaximized ? 'Restore' : 'Maximise'}
            aria-label={
              windowState.isMaximized
                ? `Restore ${windowState.title}`
                : `Maximise ${windowState.title}`
            }
            className="hidden sm:flex h-6 w-6 items-center justify-center rounded-[3px] border-2 border-[#3B2314] bg-[#FFFDF5] text-[#3B2314] hover:bg-[#FFD15C] transition-colors"
          >
            {windowState.isMaximized ? (
              <Copy className="h-3 w-3 stroke-[2.5]" />
            ) : (
              <Square className="h-3 w-3 stroke-[2.5]" />
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Close"
            aria-label={`Close ${windowState.title}`}
            className="flex h-6 w-6 items-center justify-center rounded-[3px] border-2 border-[#3B2314] bg-[#FF7EB6] text-[#3B2314] hover:bg-[#ff62a7] transition-colors"
          >
            <X className="h-3.5 w-3.5 stroke-[2.75]" />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="y2k-scroll flex-1 overflow-y-auto bg-white">{children}</div>
    </section>
  );
};
