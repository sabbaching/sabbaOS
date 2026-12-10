import React, { useEffect, useRef } from 'react';
import { X, Sparkles } from 'lucide-react';
import type { PopupAdItem } from '../types/os';

interface PopupAdProps {
  ad: PopupAdItem;
  zIndex: number;
  onFocus: () => void;
  onClose: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  onAction: (actionType: PopupAdItem['actionType']) => void;
}

const VARIANT_STYLES: Record<
  PopupAdItem['variant'],
  { bar: string; border: string; cta: string; bodyBg: string }
> = {
  bubblegum: {
    bar: 'bg-[#FF7EB6]',
    border: 'border-[#FF7EB6]',
    cta: 'bg-[#FFD15C] hover:bg-[#FF8A3D]',
    bodyBg: 'bg-[#FFFDF5]',
  },
  lemon: {
    bar: 'bg-[#FFD15C]',
    border: 'border-[#3B2314]',
    cta: 'bg-[#FF7EB6] hover:bg-[#ff64a6]',
    bodyBg: 'bg-white',
  },
  tangerine: {
    bar: 'bg-[#FF8A3D]',
    border: 'border-[#3B2314]',
    cta: 'bg-[#FFD15C] hover:bg-[#FF7EB6]',
    bodyBg: 'bg-[#FFF8E6]',
  },
};

export const PopupAd: React.FC<PopupAdProps> = ({
  ad,
  zIndex,
  onFocus,
  onClose,
  onMove,
  onAction,
}) => {
  const dragRef = useRef<{ dx: number; dy: number; dragging: boolean }>({
    dx: 0,
    dy: 0,
    dragging: false,
  });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (!dragRef.current.dragging) return;
      const maxX = Math.max(12, window.innerWidth - 310);
      const maxY = Math.max(12, window.innerHeight - 190);
      const nx = Math.min(Math.max(8, e.clientX - dragRef.current.dx), maxX);
      const ny = Math.min(Math.max(8, e.clientY - dragRef.current.dy), maxY);
      onMove(ad.id, nx, ny);
    };

    const handleUp = () => {
      dragRef.current.dragging = false;
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [ad.id, onMove]);

  const theme = VARIANT_STYLES[ad.variant];

  const handleBarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    dragRef.current = {
      dx: e.clientX - ad.position.x,
      dy: e.clientY - ad.position.y,
      dragging: true,
    };
  };

  const clampedX =
    typeof window !== 'undefined'
      ? Math.min(Math.max(8, ad.position.x), Math.max(8, window.innerWidth - 308))
      : ad.position.x;
  const clampedY =
    typeof window !== 'undefined'
      ? Math.min(Math.max(12, ad.position.y), Math.max(12, window.innerHeight - 230))
      : ad.position.y;

  return (
    <aside
      aria-label={ad.headline}
      onPointerDown={onFocus}
      style={{ left: clampedX, top: clampedY, zIndex }}
      className={`fixed w-[292px] overflow-hidden rounded-[6px] border-[3px] border-[#3B2314] shadow-[5px_5px_0px_#3B2314] ${theme.bodyBg}`}
    >
      {/* Playful Y2K Ad Title Bar */}
      <div
        onPointerDown={handleBarPointerDown}
        className={`flex h-8 cursor-grab active:cursor-grabbing select-none items-center justify-between border-b-2 border-[#3B2314] px-2.5 ${theme.bar}`}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#3B2314]" />
          <span className="truncate font-mono text-[11px] font-bold text-[#3B2314]">
            {ad.title}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onClose(ad.id)}
          aria-label={`Close ${ad.title}`}
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border border-[#3B2314] bg-white text-[#3B2314] hover:bg-[#FFE5D4]"
        >
          <X className="h-3 w-3 stroke-[2.75]" />
        </button>
      </div>

      {/* Clickable Ad Content */}
      <div className="p-3.5 space-y-2.5">
        <div className="text-sm font-bold leading-snug text-[#3B2314]">
          {ad.headline}
        </div>
        <p className="text-xs leading-relaxed text-[#6E4730]">{ad.body}</p>
        <button
          type="button"
          onClick={() => onAction(ad.actionType)}
          className={`y2k-bevel-btn w-full rounded-[4px] px-3 py-2 font-mono text-xs font-bold text-[#3B2314] ${theme.cta}`}
        >
          {ad.ctaLabel}
        </button>
      </div>
    </aside>
  );
};
