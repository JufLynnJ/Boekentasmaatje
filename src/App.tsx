import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Globe,
  LogIn,
  LogOut,
  Plus,
  RotateCcw,
  Share2,
  Star,
} from 'lucide-react';
import { AstronautReader } from './components/AstronautReader';
import { BookCoverSvg, BOOK_COVER_ICONS } from './components/BookCoverSvg';
import { CustomItemModal } from './components/CustomItemModal';
import { ItemCard } from './components/ItemCard';
import {
  ItemIllustration,
  OpenSchoolbagBackdrop,
  RememberArt,
  SchoolbagArt,
} from './components/ItemIllustration';
import { ACCENT_STYLES, DEFAULT_ITEMS } from './data/defaultItems';
import { auth, googleProvider } from './firebase';
import {
  deleteSharedMaterial,
  publishSharedMaterial,
  subscribeSharedMaterials,
  type PublishMaterialInput,
} from './services/sharedMaterialsService';
import type { BoardItem, BoardState, ItemCategory, PublisherId, ZoneId } from './types/board';
import {
  loadInitialBoardState,
  loadQuickPrefs,
  saveBoardState,
  saveQuickPrefs,
  type QuickPrefs,
} from './utils/boardStorage';

type FilterTab = 'alle' | ItemCategory;
type PublisherFilter = 'alle' | PublisherId;

interface DragSession {
  item: BoardItem;
  sourceZone: ZoneId;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  offsetX: number;
  offsetY: number;
  width: number;
  isActive: boolean;
}

const CATEGORY_TABS: { id: FilterTab; label: string }[] = [
  { id: 'alle', label: 'Alles' },
  { id: 'schoolwerk', label: 'Schoolwerk' },
  { id: 'boeken', label: 'Boekjes' },
  { id: 'kledij_weer', label: 'Weer' },
  { id: 'extra', label: 'Extra' },
];

const PUBLISHER_TABS: { id: PublisherFilter; label: string }[] = [
  { id: 'alle', label: 'Alle uitgevers' },
  { id: 'vanin', label: 'Van In' },
  { id: 'zwijsen', label: 'Zwijsen' },
  { id: 'plantyn', label: 'Plantyn' },
  { id: 'algemeen', label: 'Algemeen' },
];

export default function App() {
  const [boardState, setBoardState] = useState<BoardState>(() => loadInitialBoardState());
  const [quickPrefs, setQuickPrefs] = useState<QuickPrefs>(() => loadQuickPrefs());
  const [sharedItems, setSharedItems] = useState<BoardItem[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [filterTab, setFilterTab] = useState<FilterTab>('alle');
  const [publisherFilter, setPublisherFilter] = useState<PublisherFilter>('alle');
  const [presentationMode, setPresentationMode] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const [dragSession, setDragSession] = useState<DragSession | null>(null);
  const [hoveredZone, setHoveredZone] = useState<ZoneId | null>(null);
  const dragSessionRef = useRef<DragSession | null>(null);

  const boekentasRef = useRef<HTMLDivElement | null>(null);
  const vergeetNietRef = useRef<HTMLDivElement | null>(null);
  const trayRef = useRef<HTMLDivElement | null>(null);

  // Track Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Subscribe to universal shared materials (public read for all URL users)
  useEffect(() => {
    const unsubscribe = subscribeSharedMaterials(
      (items) => {
        setSharedItems(items);
        setSyncNotice(null);
      },
      () => {
        setSyncNotice('Gedeelde bibliotheek kon tijdelijk niet geladen worden.');
      }
    );
    return () => unsubscribe();
  }, []);

  // Persist board placement state to URL + localStorage
  useEffect(() => {
    saveBoardState(boardState);
  }, [boardState]);

  // Persist pinned / most-used prefs
  useEffect(() => {
    saveQuickPrefs(quickPrefs);
  }, [quickPrefs]);

  const allItems = useMemo<BoardItem[]>(() => {
    const seen = new Set<string>();
    const combined: BoardItem[] = [];
    for (const item of [...DEFAULT_ITEMS, ...sharedItems, ...boardState.customItems]) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        combined.push(item);
      }
    }
    return combined;
  }, [sharedItems, boardState.customItems]);

  const itemMap = useMemo(() => {
    const map = new Map<string, BoardItem>();
    allItems.forEach((item) => map.set(item.id, item));
    return map;
  }, [allItems]);

  const boekentasItems = useMemo(
    () =>
      boardState.boekentasIds
        .map((id) => itemMap.get(id))
        .filter((item): item is BoardItem => Boolean(item)),
    [boardState.boekentasIds, itemMap]
  );

  const vergeetNietItems = useMemo(
    () =>
      boardState.vergeetNietIds
        .map((id) => itemMap.get(id))
        .filter((item): item is BoardItem => Boolean(item)),
    [boardState.vergeetNietIds, itemMap]
  );

  const placedSet = useMemo(() => {
    return new Set([...boardState.boekentasIds, ...boardState.vergeetNietIds]);
  }, [boardState.boekentasIds, boardState.vergeetNietIds]);

  const pinnedSet = useMemo(() => new Set(quickPrefs.pinnedIds), [quickPrefs.pinnedIds]);

  // Top 6 most-used or pinned available items for the right-side quick-drag bar
  const mostUsedItems = useMemo(() => {
    const available = allItems.filter((item) => !placedSet.has(item.id));
    const scored = available.map((item) => {
      const pinnedBoost = pinnedSet.has(item.id) ? 1000 : 0;
      const usageBoost = quickPrefs.usageCounts[item.id] ?? 0;
      return { item, score: pinnedBoost + usageBoost };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored.filter((s) => s.score > 0).slice(0, 6).map((s) => s.item);
  }, [allItems, placedSet, pinnedSet, quickPrefs.usageCounts]);

  const trayItems = useMemo(() => {
    return allItems.filter((item) => {
      if (placedSet.has(item.id)) return false;
      if (filterTab !== 'alle' && item.category !== filterTab) return false;
      if (publisherFilter !== 'alle') {
        const itemPublisher: PublisherId = item.publisher ?? 'algemeen';
        if (itemPublisher !== publisherFilter) return false;
      }
      return true;
    });
  }, [allItems, placedSet, filterTab, publisherFilter]);

  const moveItemToZone = useCallback((itemId: string, targetZone: ZoneId) => {
    if (targetZone !== 'tray') {
      setQuickPrefs((prev) => ({
        ...prev,
        usageCounts: {
          ...prev.usageCounts,
          [itemId]: (prev.usageCounts[itemId] ?? 0) + 1,
        },
      }));
    }

    setBoardState((prev) => {
      const nextBoekentas = prev.boekentasIds.filter((id) => id !== itemId);
      const nextVergeet = prev.vergeetNietIds.filter((id) => id !== itemId);

      if (targetZone === 'boekentas') {
        nextBoekentas.push(itemId);
      } else if (targetZone === 'vergeet_niet') {
        nextVergeet.push(itemId);
      }

      return {
        ...prev,
        boekentasIds: nextBoekentas,
        vergeetNietIds: nextVergeet,
      };
    });
  }, []);

  const handleTogglePin = useCallback((itemId: string) => {
    setQuickPrefs((prev) => {
      const exists = prev.pinnedIds.includes(itemId);
      return {
        ...prev,
        pinnedIds: exists
          ? prev.pinnedIds.filter((id) => id !== itemId)
          : [itemId, ...prev.pinnedIds],
      };
    });
  }, []);

  const handleAddLocalItem = useCallback((newItem: BoardItem, targetZone: ZoneId) => {
    setBoardState((prev) => ({
      ...prev,
      customItems: [...prev.customItems, newItem],
      boekentasIds:
        targetZone === 'boekentas' ? [...prev.boekentasIds, newItem.id] : prev.boekentasIds,
      vergeetNietIds:
        targetZone === 'vergeet_niet' ? [...prev.vergeetNietIds, newItem.id] : prev.vergeetNietIds,
    }));
  }, []);

  const handleAddSharedItem = useCallback(
    async (payload: PublishMaterialInput, targetZone: ZoneId) => {
      const created = await publishSharedMaterial(payload);
      if (targetZone !== 'tray') {
        moveItemToZone(created.id, targetZone);
      }
    },
    [moveItemToZone]
  );

  const handleDeleteCustomOrShared = useCallback(async (item: BoardItem) => {
    if (item.isShared) {
      try {
        await deleteSharedMaterial(item.id);
      } catch {
        setSyncNotice('Alleen de maker kan dit gedeelde kaartje verwijderen.');
        return;
      }
    }

    setBoardState((prev) => ({
      ...prev,
      boekentasIds: prev.boekentasIds.filter((id) => id !== item.id),
      vergeetNietIds: prev.vergeetNietIds.filter((id) => id !== item.id),
      customItems: prev.customItems.filter((c) => c.id !== item.id),
    }));
  }, []);

  const handleSignIn = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setSyncNotice('Inloggen met Google werd geannuleerd of geblokkeerd.');
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    await signOut(auth);
  }, []);

  const handleClearBoard = useCallback(() => {
    setBoardState((prev) => ({
      ...prev,
      boekentasIds: [],
      vergeetNietIds: [],
    }));
  }, []);

  const handleChangeVllNumber = useCallback((nextNumber: string) => {
    setBoardState((prev) => ({
      ...prev,
      vllNumber: nextNumber,
    }));
  }, []);

  const handleToggleVergeetNietMinimized = useCallback(() => {
    setBoardState((prev) => ({
      ...prev,
      vergeetNietMinimized: !prev.vergeetNietMinimized,
    }));
  }, []);

  const handleToggleAstronaut = useCallback(() => {
    setBoardState((prev) => ({
      ...prev,
      showAstronaut: prev.showAstronaut === false,
    }));
  }, []);

  const handleLoadExample = useCallback(() => {
    setBoardState((prev) => ({
      ...prev,
      boekentasIds: ['huistaak', 'veilig-en-vlot', 'ik-pen', 'agenda', 'rekenroute'],
      vergeetNietIds: ['turnzak', 'fluovestje'],
    }));
  }, []);

  const handleCopyShareLink = useCallback(async () => {
    const shareUrl = saveBoardState(boardState);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    }
  }, [boardState]);

  const hitTestZone = useCallback((clientX: number, clientY: number): ZoneId | null => {
    const zones: { id: ZoneId; el: HTMLDivElement | null }[] = [
      { id: 'boekentas', el: boekentasRef.current },
      { id: 'vergeet_niet', el: vergeetNietRef.current },
      { id: 'tray', el: trayRef.current },
    ];

    for (const z of zones) {
      if (!z.el) continue;
      const rect = z.el.getBoundingClientRect();
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        return z.id;
      }
    }
    return null;
  }, []);

  const isDraggingAnything = dragSession !== null;

  const handlePointerDownItem = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, item: BoardItem, sourceZone: ZoneId) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const rect = e.currentTarget.getBoundingClientRect();
      const session: DragSession = {
        item,
        sourceZone,
        startX: e.clientX,
        startY: e.clientY,
        currentX: e.clientX,
        currentY: e.clientY,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
        width: rect.width,
        isActive: false,
      };
      dragSessionRef.current = session;
      setDragSession(session);
    },
    []
  );

  useEffect(() => {
    if (!isDraggingAnything) return;

    const handlePointerMove = (e: PointerEvent) => {
      const current = dragSessionRef.current;
      if (!current) return;

      const dx = e.clientX - current.startX;
      const dy = e.clientY - current.startY;
      const distance = Math.hypot(dx, dy);
      const active = current.isActive || distance > 6;

      const updated: DragSession = {
        ...current,
        currentX: e.clientX,
        currentY: e.clientY,
        isActive: active,
      };
      dragSessionRef.current = updated;
      setDragSession(updated);

      if (active) {
        const zone = hitTestZone(e.clientX, e.clientY);
        setHoveredZone(zone);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const current = dragSessionRef.current;
      if (current?.isActive) {
        const target = hitTestZone(e.clientX, e.clientY);
        if (target && target !== current.sourceZone) {
          moveItemToZone(current.item.id, target);
        }
      }
      dragSessionRef.current = null;
      setDragSession(null);
      setHoveredZone(null);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isDraggingAnything, hitTestZone, moveItemToZone]);

  const totalSelectedCount = boekentasItems.length + vergeetNietItems.length;
  const vllNumber = boardState.vllNumber || '1';
  const vergeetNietMinimized = Boolean(boardState.vergeetNietMinimized);
  const showAstronaut = boardState.showAstronaut !== false;
  const isAdmin =
    currentUser?.email === 'juf.lynn.janssens@gmail.com' && currentUser?.emailVerified;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-slate-900">
      {/* Three-Zone Top Bar */}
      <header className="border-b border-[#E5E2D9] bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setPresentationMode(false);
            }}
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Boekentasmaatje
          </a>

          {/* Zone 2: Clean single-line action links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={handleLoadExample}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Voorbeeld vullen
            </button>
            <button
              type="button"
              onClick={handleClearBoard}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bord leegmaken
            </button>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copiedLink ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-700">Link gekopieerd</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  <span>Kopieer deellink</span>
                </>
              )}
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setPresentationMode((v) => !v)}
              className={[
                'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0',
                presentationMode
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-blue-700 text-white hover:bg-blue-800',
              ].join(' ')}
            >
              {presentationMode ? (
                <>
                  <EyeOff className="h-4 w-4" />
                  <span>Terug naar bewerken</span>
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  <span>Klasbord tonen</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Classroom Board */}
      <main id="top" className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 py-6 sm:px-8">
        {/* Compact Hero / Context Strip */}
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              {presentationMode
                ? 'Kijk goed: dit nemen we vandaag mee naar huis'
                : 'Sleep wat vandaag in de boekentas moet'}
            </h1>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              {presentationMode
                ? 'Controleer samen of alles netjes in de open boekentas zit.'
                : 'Sleep uit Meest gebruikt of de Materiaalkast rechts rechtstreeks in de open boekentas.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 tabular-nums">
            <span>
              In boekentas:{' '}
              <strong className="font-semibold text-slate-900">{boekentasItems.length}</strong>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              Vergeet niet:{' '}
              <strong className="font-semibold text-slate-900">{vergeetNietItems.length}</strong>
            </span>
            {sharedItems.length > 0 && (
              <>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-slate-600">
                  <Globe className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                  <span>
                    Gedeeld: <strong className="font-semibold text-slate-900">{sharedItems.length}</strong>
                  </span>
                </span>
              </>
            )}

            {/* Mobile quick actions */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
              >
                {copiedLink ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Share2 className="h-3.5 w-3.5" />
                )}
                <span>{copiedLink ? 'Gekopieerd' : 'Deel link'}</span>
              </button>
              <button
                type="button"
                onClick={handleClearBoard}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Leeg</span>
              </button>
            </div>
          </div>
        </div>

        {syncNotice && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-900">
            <span>{syncNotice}</span>
            <button
              type="button"
              onClick={() => setSyncNotice(null)}
              className="text-xs font-semibold underline underline-offset-2"
            >
              Sluiten
            </button>
          </div>
        )}

        {/* Optional Clickable Astronaut Read-Aloud Strip */}
        {(showAstronaut || !presentationMode) && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            {showAstronaut ? (
              <AstronautReader
                boekentasItems={boekentasItems}
                vergeetNietItems={vergeetNietItems}
                vllNumber={vllNumber}
                presentationMode={presentationMode}
              />
            ) : (
              <div />
            )}

            {!presentationMode && (
              <button
                type="button"
                onClick={handleToggleAstronaut}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-800 whitespace-nowrap"
              >
                {showAstronaut ? 'Astronaut verbergen (optioneel)' : 'Astronaut tonen (voorlezen)'}
              </button>
            )}
          </div>
        )}

        {/* Two-Zone Workspace Grid (keeps right sidebar beside Boekentas on md+ screens) */}
        <div className="grid flex-1 grid-cols-1 gap-6 items-start md:grid-cols-12">
          {/* Left / Primary Stage: Open Boekentas + Vergeet Niet */}
          <div
            className={[
              'grid gap-6 grid-cols-1',
              presentationMode
                ? 'md:col-span-12 xl:grid-cols-12'
                : 'md:col-span-7 lg:col-span-8 xl:grid-cols-12',
            ].join(' ')}
          >
            {/* Zone 1: Open Boekentas */}
            <section
              ref={boekentasRef}
              aria-label="In de boekentas"
              className={[
                'flex flex-col rounded-3xl border-2 p-5 sm:p-6 transition-all duration-150',
                vergeetNietMinimized ? 'xl:col-span-12' : 'xl:col-span-7',
                presentationMode ? 'min-h-[520px]' : 'min-h-[490px]',
                hoveredZone === 'boekentas'
                  ? 'border-blue-600 bg-blue-50/90 shadow-lg ring-4 ring-blue-500/15'
                  : 'border-blue-200/90 bg-white shadow-sm',
              ].join(' ')}
            >
              <div className="flex items-center gap-4 border-b border-blue-100 pb-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 p-2">
                  <SchoolbagArt className="h-12 w-12" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                    In de boekentas
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Boekentas staat open · dit moet erin
                  </p>
                </div>
                <div className="text-right tabular-nums shrink-0">
                  <span className="font-display text-2xl font-bold text-blue-700">
                    {boekentasItems.length}
                  </span>
                  <div className="text-xs text-slate-500">
                    {boekentasItems.length === 1 ? 'stuk' : 'stuks'}
                  </div>
                </div>
              </div>

              {/* Open Schoolbag Compartment Stage */}
              <div className="relative mt-4 flex-1 rounded-[22px] pt-14 pb-8 px-4">
                <OpenSchoolbagBackdrop
                  isOpen={boekentasItems.length > 0}
                  isHovered={hoveredZone === 'boekentas'}
                />

                <div className="relative z-10 h-full">
                  {boekentasItems.length === 0 ? (
                    <div
                      className={[
                        'flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-colors',
                        hoveredZone === 'boekentas'
                          ? 'border-blue-500 bg-blue-100/60 text-blue-950'
                          : 'border-blue-300/70 bg-white/75 text-slate-600',
                      ].join(' ')}
                    >
                      <SchoolbagArt className="h-14 w-14 opacity-55" />
                      <p className="mt-3 text-base font-semibold text-slate-800">
                        {hoveredZone === 'boekentas'
                          ? 'Laat maar los in de open boekentas!'
                          : 'De boekentas staat open'}
                      </p>
                      <p className="mt-1 max-w-xs text-sm text-slate-600">
                        Sleep rechts vanuit Meest gebruikt of de Materiaalkast wat vandaag mee in de boekentas moet.
                      </p>
                    </div>
                  ) : (
                    <div
                      className={[
                        'grid gap-3',
                        vergeetNietMinimized
                          ? presentationMode
                            ? 'grid-cols-2 sm:grid-cols-4'
                            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                          : presentationMode
                            ? 'grid-cols-2 sm:grid-cols-3'
                            : 'grid-cols-1 sm:grid-cols-2',
                      ].join(' ')}
                    >
                      {boekentasItems.map((item) => (
                        <ItemCard
                          key={item.id}
                          item={item}
                          zone="boekentas"
                          presentationMode={presentationMode}
                          vllNumber={vllNumber}
                          onChangeVllNumber={handleChangeVllNumber}
                          isDragging={dragSession?.isActive && dragSession.item.id === item.id}
                          onPointerDown={handlePointerDownItem}
                          onRemoveFromZone={(id) => moveItemToZone(id, 'tray')}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {hoveredZone === 'boekentas' && boekentasItems.length > 0 && (
                <div className="mt-3 rounded-xl border border-dashed border-blue-500 bg-blue-50 py-2 text-center text-sm font-semibold text-blue-800">
                  Laat los om in de open boekentas te steken
                </div>
              )}
            </section>

            {/* Zone 2: Vergeet Niet! Vak (Collapsible / Minimizable) */}
            <section
              ref={vergeetNietRef}
              aria-label="Vergeet niet vak"
              className={[
                'flex flex-col rounded-3xl border-2 transition-all duration-150',
                vergeetNietMinimized
                  ? 'xl:col-span-12 px-5 py-3.5'
                  : presentationMode
                    ? 'xl:col-span-5 p-5 sm:p-6 min-h-[520px]'
                    : 'xl:col-span-5 p-5 sm:p-6 min-h-[490px]',
                hoveredZone === 'vergeet_niet'
                  ? 'border-amber-500 bg-amber-50 shadow-lg ring-4 ring-amber-500/15'
                  : 'border-amber-300/90 bg-[#FFFDF7] shadow-sm',
              ].join(' ')}
            >
              <div
                className={[
                  'flex items-center gap-3.5',
                  vergeetNietMinimized ? '' : 'border-b border-amber-200/70 pb-4',
                ].join(' ')}
              >
                <div
                  className={[
                    'shrink-0 flex items-center justify-center rounded-2xl bg-amber-100/80',
                    vergeetNietMinimized ? 'h-11 w-11 p-1.5' : 'h-16 w-16 p-2',
                  ].join(' ')}
                >
                  <RememberArt className={vergeetNietMinimized ? 'h-8 w-8' : 'h-12 w-12'} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h2
                      className={[
                        'font-display font-bold text-slate-900',
                        vergeetNietMinimized ? 'text-lg' : 'text-xl sm:text-2xl',
                      ].join(' ')}
                    >
                      Vergeet niet!
                    </h2>
                    <span className="text-xs font-medium text-amber-900/80 tabular-nums">
                      ({vergeetNietItems.length}{' '}
                      {vergeetNietItems.length === 1 ? 'punt' : 'punten'})
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-amber-900/80 truncate">
                    {vergeetNietMinimized && vergeetNietItems.length > 0
                      ? vergeetNietItems.map((i) => i.label).join(' · ')
                      : vergeetNietMinimized
                        ? hoveredZone === 'vergeet_niet'
                          ? 'Laat los om bij Vergeet niet te zetten!'
                          : 'Geminimaliseerd · sleep spullen hierop of klap open'
                        : 'Apart meenemen of aandoen'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleToggleVergeetNietMinimized}
                  aria-expanded={!vergeetNietMinimized}
                  title={vergeetNietMinimized ? 'Vergeet niet openklappen' : 'Vergeet niet minimaliseren'}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/80 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100/70 whitespace-nowrap shrink-0"
                >
                  {vergeetNietMinimized ? (
                    <>
                      <ChevronUp className="h-4 w-4" />
                      <span>Openklappen</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4" />
                      <span>Minimaliseer</span>
                    </>
                  )}
                </button>
              </div>

              {!vergeetNietMinimized && (
                <>
                  <div className="mt-5 flex-1">
                    {vergeetNietItems.length === 0 ? (
                      <div
                        className={[
                          'flex h-full min-h-[290px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-colors',
                          hoveredZone === 'vergeet_niet'
                            ? 'border-amber-500 bg-amber-100/60 text-amber-950'
                            : 'border-amber-300/80 bg-amber-50/40 text-slate-600',
                        ].join(' ')}
                      >
                        <RememberArt className="h-14 w-14 opacity-50" />
                        <p className="mt-3 text-base font-semibold text-slate-800">
                          {hoveredZone === 'vergeet_niet'
                            ? 'Laat maar los bij Vergeet niet!'
                            : 'Nog niets bij Vergeet niet'}
                        </p>
                        <p className="mt-1 max-w-xs text-sm text-slate-500">
                          Sleep hier spullen zoals de zwemzak, turnzak, fluovestje of regenjas.
                        </p>
                      </div>
                    ) : (
                      <div
                        className={[
                          'grid gap-3',
                          presentationMode ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1',
                        ].join(' ')}
                      >
                        {vergeetNietItems.map((item) => (
                          <ItemCard
                            key={item.id}
                            item={item}
                            zone="vergeet_niet"
                            presentationMode={presentationMode}
                            vllNumber={vllNumber}
                            onChangeVllNumber={handleChangeVllNumber}
                            isDragging={dragSession?.isActive && dragSession.item.id === item.id}
                            onPointerDown={handlePointerDownItem}
                            onRemoveFromZone={(id) => moveItemToZone(id, 'tray')}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {hoveredZone === 'vergeet_niet' && vergeetNietItems.length > 0 && (
                    <div className="mt-4 rounded-xl border border-dashed border-amber-500 bg-amber-100/70 py-2.5 text-center text-sm font-semibold text-amber-950">
                      Laat los bij Vergeet niet!
                    </div>
                  )}
                </>
              )}
            </section>
          </div>

          {/* Right Sidebar: Meest gebruikt + Materiaalkast (always on the right beside Boekentas on md+) */}
          {!presentationMode && (
            <aside
              ref={trayRef}
              aria-label="Meest gebruikt en materiaalkast"
              className="md:col-span-5 lg:col-span-4 flex flex-col gap-4"
            >
              {/* Quick-Drag Block: Meest gebruikt */}
              <section
                aria-label="Meest gebruikt"
                className="rounded-3xl border border-blue-200/80 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-amber-500 shrink-0" fill="currentColor" aria-hidden="true" />
                    <h2 className="font-display text-base font-bold text-slate-900">
                      Meest gebruikt
                    </h2>
                  </div>
                  <span className="text-[11px] text-slate-500">Snel slepen</span>
                </div>

                {mostUsedItems.length === 0 ? (
                  <p className="mt-2.5 text-xs text-slate-500">
                    Alle favoriete kaartjes staan al in de boekentas of bij Vergeet niet.
                  </p>
                ) : (
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {mostUsedItems.map((item) => (
                      <ItemCard
                        key={`quick-${item.id}`}
                        item={item}
                        zone="tray"
                        compact
                        isPinned={pinnedSet.has(item.id)}
                        vllNumber={vllNumber}
                        onTogglePin={handleTogglePin}
                        isDragging={dragSession?.isActive && dragSession.item.id === item.id}
                        onPointerDown={handlePointerDownItem}
                        onQuickMove={moveItemToZone}
                      />
                    ))}
                  </div>
                )}
              </section>

              {/* Full Materiaalkast */}
              <section
                aria-label="Materiaalkast met sleepbare kaartjes"
                className={[
                  'flex flex-col rounded-3xl border p-5 transition-colors',
                  hoveredZone === 'tray'
                    ? 'border-slate-400 bg-slate-100/80'
                    : 'border-[#E5E2D9] bg-white shadow-sm',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      Materiaalkast
                    </h2>
                    <p className="text-xs text-slate-500">
                      {trayItems.length} kaartjes beschikbaar
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 transition-colors hover:border-blue-300 hover:bg-blue-100 whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Foto / kaartje</span>
                  </button>
                </div>

                {/* Workspace auth bar for universal sharing */}
                {authReady && (
                  <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2 text-xs text-slate-600">
                    {currentUser ? (
                      <>
                        <span className="truncate">
                          Ingelogd als{' '}
                          <strong className="font-semibold text-slate-900">
                            {currentUser.displayName?.split(' ')[0] || 'Leerkracht'}
                          </strong>{' '}
                          · delen actief
                        </span>
                        <button
                          type="button"
                          onClick={() => void handleSignOut()}
                          className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0"
                        >
                          <LogOut className="h-3.5 w-3.5" />
                          <span>Uitloggen</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="truncate">Eigen materiaal delen met iedereen?</span>
                        <button
                          type="button"
                          onClick={() => void handleSignIn()}
                          className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
                        >
                          <LogIn className="h-3.5 w-3.5" />
                          <span>Inloggen</span>
                        </button>
                      </>
                    )}
                  </div>
                )}

                {/* Category Filter Segmented Bar */}
                <div
                  className="mt-3.5 flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1"
                  role="tablist"
                  aria-label="Filter spullen op categorie"
                >
                  {CATEGORY_TABS.map((tab) => {
                    const active = filterTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setFilterTab(tab.id)}
                        className={[
                          'flex-1 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0',
                          active
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900',
                        ].join(' ')}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Publisher Filter Segmented Bar */}
                <div
                  className="mt-2.5 flex items-center gap-1 overflow-x-auto rounded-xl bg-blue-50/70 p-1"
                  role="tablist"
                  aria-label="Filter schriften op uitgeverij"
                >
                  {PUBLISHER_TABS.map((pub) => {
                    const active = publisherFilter === pub.id;
                    return (
                      <button
                        key={pub.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setPublisherFilter(pub.id)}
                        className={[
                          'flex-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0',
                          active
                            ? 'bg-white text-blue-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900',
                        ].join(' ')}
                      >
                        {pub.label}
                      </button>
                    );
                  })}
                </div>

                {/* Shelf Items Grid */}
                <div className="mt-4 grid grid-cols-1 gap-3">
                  {trayItems.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
                      <p className="text-sm font-medium text-slate-700">
                        {totalSelectedCount > 0 && filterTab === 'alle'
                          ? 'Alle kaartjes staan al op het bord!'
                          : 'Geen kaartjes meer in deze groep.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsAddModalOpen(true)}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-blue-700 border border-slate-200 hover:bg-slate-50"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Upload nieuw kaartje</span>
                      </button>
                    </div>
                  ) : (
                    trayItems.map((item) => {
                      const canDelete =
                        Boolean(item.isCustom) &&
                        (!item.isShared ||
                          isAdmin ||
                          (Boolean(currentUser?.uid) && currentUser?.uid === item.authorUid));

                      return (
                        <ItemCard
                          key={item.id}
                          item={item}
                          zone="tray"
                          canDelete={canDelete}
                          isPinned={pinnedSet.has(item.id)}
                          vllNumber={vllNumber}
                          onChangeVllNumber={handleChangeVllNumber}
                          onTogglePin={handleTogglePin}
                          isDragging={dragSession?.isActive && dragSession.item.id === item.id}
                          onPointerDown={handlePointerDownItem}
                          onDeleteCustom={(targetItem) => void handleDeleteCustomOrShared(targetItem)}
                          onQuickMove={moveItemToZone}
                        />
                      );
                    })
                  )}
                </div>

                {hoveredZone === 'tray' && dragSession?.sourceZone !== 'tray' && (
                  <div className="mt-4 rounded-xl border border-dashed border-slate-400 bg-white py-2.5 text-center text-xs font-semibold text-slate-700">
                    Laat los om terug in de kast te leggen
                  </div>
                )}
              </section>
            </aside>
          )}
        </div>
      </main>

      {/* Floating Drag Ghost Overlay */}
      {dragSession?.isActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-50"
          style={{
            width: Math.min(Math.max(dragSession.width, 190), 260),
            transform: `translate3d(${dragSession.currentX - dragSession.offsetX}px, ${
              dragSession.currentY - dragSession.offsetY
            }px, 0) rotate(-1.5deg) scale(1.04)`,
          }}
        >
          <div
            className={[
              'flex items-center gap-3 rounded-2xl border-2 p-3 shadow-2xl',
              ACCENT_STYLES[dragSession.item.accent].surface,
              hoveredZone === 'boekentas'
                ? 'border-blue-600'
                : hoveredZone === 'vergeet_niet'
                  ? 'border-amber-500'
                  : 'border-slate-300',
            ].join(' ')}
          >
            {dragSession.item.coverImage || BOOK_COVER_ICONS.has(dragSession.item.icon) ? (
              <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                {dragSession.item.coverImage ? (
                  <img
                    src={dragSession.item.coverImage}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <BookCoverSvg icon={dragSession.item.icon} className="h-full w-full" />
                )}
                {dragSession.item.id === 'werkboekje-vll' && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 flex h-4 min-w-4 items-center justify-center rounded-full border border-rose-700 bg-white px-1 text-[10px] font-bold text-rose-900 tabular-nums">
                    {vllNumber}
                  </span>
                )}
              </div>
            ) : (
              <div
                className={[
                  'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl p-1.5',
                  ACCENT_STYLES[dragSession.item.accent].iconBg,
                ].join(' ')}
              >
                <ItemIllustration icon={dragSession.item.icon} className="w-9 h-9" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-slate-900 leading-snug">
                {dragSession.item.label}
              </div>
              {dragSession.item.subtitle && (
                <div className="text-xs text-slate-500 truncate">
                  {dragSession.item.id === 'werkboekje-vll'
                    ? `Zwijsen · Boekje ${vllNumber}`
                    : dragSession.item.subtitle}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quiet Publisher Copyright & Credit Footer */}
      <footer className="mt-8 border-t border-[#E5E2D9] bg-white/60">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-1.5 px-4 py-4 sm:px-8 text-xs leading-relaxed text-slate-500">
          <p className="font-medium text-slate-700">
            Boekentasmaatje · gemaakt met AI door juf Lynn
          </p>
          <p>
            Boekentasmaatje is uitsluitend bedoeld om leerlingen in het klasgebeuren te helpen bij
            het ordenen van hun boekentas. Alle getoonde schrift- en methodevoorkanten blijven
            auteursrechtelijk eigendom van de respectieve uitgeverijen (o.a. Uitgeverij Van In,
            Uitgeverij Zwijsen en Uitgeverij Plantyn) en dienen via de school aangekocht te worden.
          </p>
        </div>
      </footer>

      {/* Custom & Shared Item Creator Modal */}
      <CustomItemModal
        isOpen={isAddModalOpen}
        user={currentUser}
        onSignIn={handleSignIn}
        onClose={() => setIsAddModalOpen(false)}
        onAddLocal={handleAddLocalItem}
        onAddShared={handleAddSharedItem}
      />
    </div>
  );
}
