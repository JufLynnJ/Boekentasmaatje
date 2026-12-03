import React, { useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { Globe, ImagePlus, LogIn, Plus, Trash2, X } from 'lucide-react';
import { CUSTOM_ICON_OPTIONS } from '../data/defaultItems';
import type { AccentTheme, BoardItem, IconKey, ItemCategory, ZoneId } from '../types/board';
import { compressCoverImage } from '../utils/imageCompress';
import { ItemIllustration } from './ItemIllustration';

interface CustomItemModalProps {
  isOpen: boolean;
  user: User | null;
  onSignIn: () => Promise<void>;
  onClose: () => void;
  onAddLocal: (item: BoardItem, targetZone: ZoneId) => void;
  onAddShared: (
    payload: {
      label: string;
      subtitle?: string;
      category: ItemCategory;
      icon: IconKey;
      accent: AccentTheme;
      coverImage?: string;
    },
    targetZone: ZoneId
  ) => Promise<void>;
}

const QUICK_SUGGESTIONS: {
  label: string;
  icon: IconKey;
  accent: AccentTheme;
  category: ItemCategory;
}[] = [
  { label: 'Fruitdoos', icon: 'lunchbox', accent: 'emerald', category: 'extra' },
  { label: 'Drinkbus', icon: 'drinkbus', accent: 'blue', category: 'extra' },
  { label: 'Briefje mee', icon: 'brief', accent: 'amber', category: 'schoolwerk' },
  { label: 'Bibboek', icon: 'bibboek', accent: 'indigo', category: 'boeken' },
  { label: 'Laarsjes', icon: 'laarsjes', accent: 'orange', category: 'kledij_weer' },
  { label: 'Traktatie', icon: 'feest', accent: 'amber', category: 'extra' },
];

const CATEGORY_OPTIONS: { id: ItemCategory; label: string }[] = [
  { id: 'schoolwerk', label: 'Schoolwerk' },
  { id: 'boeken', label: 'Boekjes' },
  { id: 'kledij_weer', label: 'Weer' },
  { id: 'extra', label: 'Extra' },
];

export function CustomItemModal({
  isOpen,
  user,
  onSignIn,
  onClose,
  onAddLocal,
  onAddShared,
}: CustomItemModalProps) {
  const [label, setLabel] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<ItemCategory>('extra');
  const [selectedIcon, setSelectedIcon] = useState<IconKey>('custom_ster');
  const [selectedAccent, setSelectedAccent] = useState<AccentTheme>('blue');
  const [targetZone, setTargetZone] = useState<ZoneId>('tray');
  const [coverImage, setCoverImage] = useState<string>('');
  const [shareUniversally, setShareUniversally] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const resetForm = () => {
    setLabel('');
    setSubtitle('');
    setCategory('extra');
    setSelectedIcon('custom_ster');
    setSelectedAccent('blue');
    setTargetZone('tray');
    setCoverImage('');
    setErrorMsg(null);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    try {
      const compressed = await compressCoverImage(file);
      setCoverImage(compressed);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Kon de afbeelding niet verwerken.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = label.trim();
    if (!trimmed) return;

    setErrorMsg(null);

    if (shareUniversally && user) {
      try {
        setSubmitting(true);
        await onAddShared(
          {
            label: trimmed,
            subtitle: subtitle.trim() || undefined,
            category,
            icon: selectedIcon,
            accent: selectedAccent,
            coverImage: coverImage || undefined,
          },
          targetZone
        );
        resetForm();
        onClose();
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Opslaan in de gedeelde bibliotheek mislukte.'
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const newItem: BoardItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      label: trimmed.slice(0, 50),
      subtitle: subtitle.trim().slice(0, 40) || undefined,
      category,
      icon: selectedIcon,
      accent: selectedAccent,
      coverImage: coverImage || undefined,
      isCustom: true,
    };

    onAddLocal(newItem, targetZone);
    resetForm();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px] overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-item-title"
    >
      <div
        className="my-auto w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="custom-item-title" className="font-display text-xl font-bold text-slate-900">
              Eigen materiaal toevoegen
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Upload een voorkant of kies een tekening en deel het eventueel met alle leerkrachten.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sluiten"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Quick suggestions */}
          <div>
            <div className="text-xs font-medium text-slate-500">Snelle ideeën</div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {QUICK_SUGGESTIONS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setLabel(s.label);
                    setSelectedIcon(s.icon);
                    setSelectedAccent(s.accent);
                    setCategory(s.category);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-900 whitespace-nowrap"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="custom-item-name" className="block text-sm font-medium text-slate-800">
                Naam *
              </label>
              <input
                id="custom-item-name"
                type="text"
                required
                maxLength={50}
                autoFocus
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="bv. Kangoeroe, Fruitdoos..."
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div>
              <label htmlFor="custom-item-sub" className="block text-sm font-medium text-slate-800">
                Korte tip / uitgeverij
              </label>
              <input
                id="custom-item-sub"
                type="text"
                maxLength={40}
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="bv. Zwijsen, Vrijdag mee..."
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
          </div>

          {/* Upload cover photo */}
          <div>
            <div className="text-sm font-medium text-slate-800">Eigen foto of voorkant uploaden (optioneel)</div>
            <div className="mt-1.5 flex items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              {coverImage ? (
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2.5 w-full">
                  <img
                    src={coverImage}
                    alt="Voorbeeld voorkant"
                    className="h-16 w-12 rounded-md border border-slate-200 object-cover bg-white"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-800">Foto klaar</div>
                    <div className="text-xs text-slate-500">
                      Wordt getoond op het bord in plaats van een icoontje.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCoverImage('');
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    aria-label="Foto verwijderen"
                    className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onDrop={async (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const file = e.dataTransfer.files?.[0];
                    if (!file) return;
                    setErrorMsg(null);
                    try {
                      const compressed = await compressCoverImage(file);
                      setCoverImage(compressed);
                    } catch (err) {
                      setErrorMsg(
                        err instanceof Error ? err.message : 'Kon de afbeelding niet verwerken.'
                      );
                    }
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-blue-400 hover:bg-blue-50/60 hover:text-blue-900"
                >
                  <ImagePlus className="h-4 w-4" />
                  <span>Klik of sleep hier een foto van je schrift, kaartje of spullen</span>
                </button>
              )}
            </div>
          </div>

          {/* Icon picker (shown if no uploaded cover photo) */}
          {!coverImage && (
            <div>
              <div className="text-sm font-medium text-slate-800">Of kies een tekening</div>
              <div className="mt-1.5 grid grid-cols-5 gap-2">
                {CUSTOM_ICON_OPTIONS.map((opt) => {
                  const active = selectedIcon === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => {
                        setSelectedIcon(opt.key);
                        setSelectedAccent(opt.defaultAccent);
                      }}
                      className={[
                        'flex flex-col items-center gap-1 rounded-xl border p-2 transition-all',
                        active
                          ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-600/20'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50',
                      ].join(' ')}
                    >
                      <ItemIllustration icon={opt.key} className="w-8 h-8" />
                      <span className="text-[11px] font-medium text-slate-700 truncate w-full text-center">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Category + Destination */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="text-sm font-medium text-slate-800">Tabblad in kast</div>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {CATEGORY_OPTIONS.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={[
                      'rounded-xl border px-2.5 py-2 text-xs font-medium transition-colors whitespace-nowrap',
                      category === cat.id
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100',
                    ].join(' ')}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-medium text-slate-800">Meteen plaatsen</div>
              <div className="mt-1.5 grid grid-cols-1 gap-1.5">
                {[
                  { id: 'tray' as ZoneId, label: 'In materiaalkast' },
                  { id: 'boekentas' as ZoneId, label: 'In de boekentas' },
                  { id: 'vergeet_niet' as ZoneId, label: 'In Vergeet niet!' },
                ].map((dest) => (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => setTargetZone(dest.id)}
                    className={[
                      'rounded-xl border px-3 py-1.5 text-xs font-medium text-left transition-colors whitespace-nowrap',
                      targetZone === dest.id
                        ? 'border-blue-600 bg-blue-50 text-blue-900 font-semibold'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100',
                    ].join(' ')}
                  >
                    {dest.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Universal Sharing Panel */}
          <div className="rounded-2xl border border-blue-200/80 bg-blue-50/50 p-3.5">
            <div className="flex items-start gap-3">
              <Globe className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-slate-900">
                  Delen met iedereen die Boekentasmaatje gebruikt
                </div>
                {user ? (
                  <label className="mt-1.5 flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={shareUniversally}
                      onChange={(e) => setShareUniversally(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                    />
                    <span>
                      Zichtbaar maken voor alle leerkrachten (als {user.displayName?.split(' ')[0] || 'leerkracht'})
                    </span>
                  </label>
                ) : (
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-slate-600">
                      Log in met Google om dit kaartje universeel te delen. Zonder inloggen blijft het enkel op jouw bord.
                    </p>
                    <button
                      type="button"
                      onClick={() => void onSignIn()}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-blue-200 px-3 py-1.5 text-xs font-semibold text-blue-800 shadow-sm hover:bg-blue-50 whitespace-nowrap"
                    >
                      <LogIn className="h-3.5 w-3.5" />
                      <span>Inloggen met Google</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800">
              {errorMsg}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              Annuleren
            </button>
            <button
              type="submit"
              disabled={!label.trim() || submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-4 w-4" />
              <span>
                {submitting
                  ? 'Opslaan...'
                  : shareUniversally && user
                    ? 'Toevoegen & delen'
                    : 'Toevoegen'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
