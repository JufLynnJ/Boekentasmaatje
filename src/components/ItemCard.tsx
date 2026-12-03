import React, { useState } from 'react';
import { GripVertical, Minus, Plus, Star, Trash2, X } from 'lucide-react';
import { ACCENT_STYLES } from '../data/defaultItems';
import type { BoardItem, ZoneId } from '../types/board';
import { BOOK_COVER_ICONS } from './BookCoverSvg';
import { ItemIllustration } from './ItemIllustration';

interface ItemCardProps {
  item: BoardItem;
  zone: ZoneId;
  isDragging?: boolean;
  presentationMode?: boolean;
  compact?: boolean;
  canDelete?: boolean;
  isPinned?: boolean;
  vllNumber?: string;
  onChangeVllNumber?: (nextNumber: string) => void;
  onTogglePin?: (itemId: string) => void;
  onPointerDown?: (e: React.PointerEvent<HTMLDivElement>, item: BoardItem, zone: ZoneId) => void;
  onRemoveFromZone?: (itemId: string) => void;
  onDeleteCustom?: (item: BoardItem) => void;
  onQuickMove?: (itemId: string, targetZone: ZoneId) => void;
}

export function ItemCard({
  item,
  zone,
  isDragging = false,
  presentationMode = false,
  compact = false,
  canDelete = false,
  isPinned = false,
  vllNumber = '1',
  onChangeVllNumber,
  onTogglePin,
  onPointerDown,
  onRemoveFromZone,
  onDeleteCustom,
  onQuickMove,
}: ItemCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const accent = ACCENT_STYLES[item.accent] ?? ACCENT_STYLES.slate;
  const inDropZone = zone !== 'tray';
  const showCoverPhoto = Boolean(item.coverImage) && !imgFailed;
  const showSvgBookCover = !showCoverPhoto && (Boolean(item.isBookCover) || BOOK_COVER_ICONS.has(item.icon));
  const isVllWorkbook = item.id === 'werkboekje-vll';
  const parsedVll = Number.parseInt(vllNumber, 10);

  const stepVll = (delta: number) => {
    if (!onChangeVllNumber) return;
    const base = Number.isFinite(parsedVll) ? parsedVll : 1;
    const next = Math.min(12, Math.max(1, base + delta));
    onChangeVllNumber(String(next));
  };

  const displaySubtitle = isVllWorkbook
    ? `Zwijsen · Boekje ${vllNumber}`
    : item.subtitle;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${item.label}${inDropZone ? ' (verwijderen of verslepen)' : ' (versleep naar boekentas of vergeet niet)'}`}
      onPointerDown={(e) => {
        if (presentationMode) return;
        if ((e.target as HTMLElement).closest('button, select, input')) return;
        onPointerDown?.(e, item, zone);
      }}
      onKeyDown={(e) => {
        if (presentationMode) return;
        if ((e.target as HTMLElement).closest('button, select, input')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (zone === 'tray') {
            onQuickMove?.(item.id, 'boekentas');
          } else {
            onRemoveFromZone?.(item.id);
          }
        }
      }}
      className={[
        'group relative select-none touch-none rounded-2xl border transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2',
        accent.surface,
        accent.border,
        presentationMode
          ? 'p-4 shadow-sm cursor-default'
          : compact
            ? 'p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] hover:shadow-[0_5px_14px_rgba(15,23,42,0.09)] hover:-translate-y-0.5 cursor-grab active:cursor-grabbing'
            : 'p-3 shadow-[0_1px_3px_rgba(15,23,42,0.06)] hover:shadow-[0_6px_16px_rgba(15,23,42,0.09)] hover:-translate-y-0.5 cursor-grab active:cursor-grabbing',
        isDragging ? 'opacity-30 scale-95' : 'opacity-100',
      ].join(' ')}
    >
      {/* Remove from zone button */}
      {inDropZone && !presentationMode && onRemoveFromZone && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemoveFromZone(item.id);
          }}
          title="Haal uit dit vak"
          aria-label={`${item.label} weghalen`}
          className="absolute -top-2 -right-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}

      {/* Top-right tray actions: pin to Meest gebruikt + delete custom */}
      {zone === 'tray' && !presentationMode && (
        <div className="absolute top-1.5 right-1.5 z-10 flex items-center gap-0.5">
          {onTogglePin && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onTogglePin(item.id);
              }}
              title={isPinned ? 'Verwijder uit Meest gebruikt' : 'Zet bij Meest gebruikt'}
              aria-label={isPinned ? `${item.label} losmaken` : `${item.label} vastpinnen bij Meest gebruikt`}
              className={[
                'flex h-6 w-6 items-center justify-center rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500',
                isPinned
                  ? 'text-amber-500 opacity-100 hover:bg-amber-50'
                  : 'text-slate-300 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 hover:bg-slate-100 hover:text-amber-500 focus-visible:opacity-100',
              ].join(' ')}
            >
              <Star className="h-3.5 w-3.5" fill={isPinned ? 'currentColor' : 'none'} />
            </button>
          )}
          {canDelete && onDeleteCustom && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteCustom(item);
              }}
              title={item.isShared ? 'Gedeeld kaartje verwijderen' : 'Eigen kaartje verwijderen'}
              aria-label={`${item.label} verwijderen`}
              className="flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 hover:bg-rose-50 hover:text-rose-600 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}

      <div
        className={
          inDropZone && presentationMode
            ? 'flex flex-col items-center text-center gap-3'
            : 'flex items-center gap-2.5'
        }
      >
        {showCoverPhoto || showSvgBookCover ? (
          <div
            className={[
              'relative shrink-0 overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm',
              presentationMode
                ? 'w-20 h-28'
                : inDropZone
                  ? 'w-12 h-16'
                  : compact
                    ? 'w-9 h-12'
                    : 'w-11 h-14',
            ].join(' ')}
          >
            {showCoverPhoto ? (
              <img
                src={item.coverImage}
                alt={item.label}
                referrerPolicy="no-referrer"
                draggable={false}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <ItemIllustration icon={item.icon} className="h-full w-full" />
            )}
            {/* Subtle book spine crease */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-black/10"
            />
            {isVllWorkbook && (
              <span
                aria-hidden="true"
                className={[
                  'absolute left-1/2 -translate-x-1/2 flex items-center justify-center rounded-full border border-rose-700 bg-white font-bold text-rose-900 shadow-xs tabular-nums',
                  presentationMode
                    ? 'bottom-1.5 h-6 min-w-6 px-1.5 text-xs'
                    : 'bottom-0.5 h-4 min-w-4 px-1 text-[10px]',
                ].join(' ')}
              >
                {vllNumber}
              </span>
            )}
          </div>
        ) : (
          <div
            className={[
              'shrink-0 flex items-center justify-center rounded-xl transition-transform duration-150',
              accent.iconBg,
              presentationMode
                ? 'w-20 h-20 p-2'
                : inDropZone
                  ? 'w-14 h-14 p-1.5'
                  : compact
                    ? 'w-10 h-10 p-1'
                    : 'w-12 h-12 p-1.5',
            ].join(' ')}
          >
            <ItemIllustration
              icon={item.icon}
              className={
                presentationMode
                  ? 'w-16 h-16'
                  : inDropZone
                    ? 'w-11 h-11'
                    : compact
                      ? 'w-7 h-7'
                      : 'w-9 h-9'
              }
            />
          </div>
        )}

        <div className="min-w-0 flex-1 pr-4">
          <div
            className={[
              'font-semibold leading-snug text-slate-900',
              presentationMode
                ? 'text-lg'
                : inDropZone
                  ? 'text-base'
                  : compact
                    ? 'text-[13px] truncate'
                    : 'text-[14px]',
            ].join(' ')}
          >
            {item.label}
            {isVllWorkbook && presentationMode && (
              <span className="ml-1.5 font-bold text-rose-700 tabular-nums">({vllNumber})</span>
            )}
          </div>
          {!presentationMode && !compact && (displaySubtitle || item.isShared) && (
            <div className="mt-0.5 text-xs text-slate-500 truncate">
              {displaySubtitle}
              {displaySubtitle && item.isShared ? ' · ' : ''}
              {item.isShared ? `Gedeeld door ${item.authorName || 'leerkracht'}` : ''}
            </div>
          )}

          {/* Editable workbook number control for Veilig Leren Lezen */}
          {isVllWorkbook && !presentationMode && !compact && onChangeVllNumber && (
            <div
              className="mt-2 inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50/70 p-0.5"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => stepVll(-1)}
                aria-label="Vorig werkboeknummer"
                className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-rose-800 hover:bg-rose-100 transition-colors"
              >
                <Minus className="h-3 w-3" />
              </button>
              <select
                aria-label="Kies werkboeknummer Veilig Leren Lezen"
                value={vllNumber}
                onChange={(e) => onChangeVllNumber(e.target.value)}
                className="bg-transparent px-1 text-xs font-bold text-rose-900 tabular-nums focus:outline-none cursor-pointer"
              >
                {Array.from({ length: 12 }, (_, idx) => String(idx + 1)).map((num) => (
                  <option key={num} value={num}>
                    Nr. {num}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => stepVll(1)}
                aria-label="Volgend werkboeknummer"
                className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-rose-800 hover:bg-rose-100 transition-colors"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>

        {!inDropZone && !presentationMode && !compact && (
          <GripVertical
            className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-slate-400 transition-colors"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Quick tap-assign buttons on tray items */}
      {zone === 'tray' && !presentationMode && !compact && onQuickMove && (
        <div className="mt-2.5 flex items-center gap-1.5 border-t border-slate-100 pt-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickMove(item.id, 'boekentas');
            }}
            className="flex-1 rounded-lg bg-blue-50/80 px-2 py-1 text-xs font-medium text-blue-800 transition-colors hover:bg-blue-100 whitespace-nowrap"
          >
            + Boekentas
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickMove(item.id, 'vergeet_niet');
            }}
            className="flex-1 rounded-lg bg-amber-50/90 px-2 py-1 text-xs font-medium text-amber-900 transition-colors hover:bg-amber-100 whitespace-nowrap"
          >
            + Vergeet niet
          </button>
        </div>
      )}
    </div>
  );
}
