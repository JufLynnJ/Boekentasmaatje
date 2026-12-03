import type { BoardItem, BoardState } from '../types/board';

const STORAGE_KEY = 'boekentasbord_state_v1';
const URL_PARAM = 'bord';

export const EMPTY_BOARD_STATE: BoardState = {
  boekentasIds: [],
  vergeetNietIds: [],
  customItems: [],
  vllNumber: '1',
  vergeetNietMinimized: false,
  showAstronaut: true,
};

function encodeBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64Url(encoded: string): string {
  const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (base64.length % 4)) % 4;
  const padded = base64 + '='.repeat(padLength);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function sanitizeState(raw: unknown): BoardState | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Record<string, unknown>;
  const boekentasIds = Array.isArray(candidate.boekentasIds)
    ? candidate.boekentasIds.filter((id): id is string => typeof id === 'string')
    : [];
  const vergeetNietIds = Array.isArray(candidate.vergeetNietIds)
    ? candidate.vergeetNietIds.filter((id): id is string => typeof id === 'string')
    : [];
  const customItems = Array.isArray(candidate.customItems)
    ? candidate.customItems.filter(
        (item): item is BoardItem =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as BoardItem).id === 'string' &&
          typeof (item as BoardItem).label === 'string'
      )
    : [];
  const vllNumber =
    typeof candidate.vllNumber === 'string' && candidate.vllNumber.trim()
      ? candidate.vllNumber.trim().slice(0, 6)
      : '1';
  const vergeetNietMinimized = Boolean(candidate.vergeetNietMinimized);
  const showAstronaut = candidate.showAstronaut !== false;

  return {
    boekentasIds,
    vergeetNietIds,
    customItems,
    vllNumber,
    vergeetNietMinimized,
    showAstronaut,
  };
}

export function loadInitialBoardState(): BoardState {
  try {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get(URL_PARAM);
    if (encoded) {
      const parsed = JSON.parse(decodeBase64Url(encoded));
      const clean = sanitizeState(parsed);
      if (clean) return clean;
    }
  } catch {
    // Ignore malformed URL parameters and fall back to localStorage
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      const clean = sanitizeState(parsed);
      if (clean) return clean;
    }
  } catch {
    // Ignore storage read errors
  }

  return EMPTY_BOARD_STATE;
}

export function saveBoardState(state: BoardState): string {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }

  const hasContent =
    state.boekentasIds.length > 0 ||
    state.vergeetNietIds.length > 0 ||
    state.customItems.length > 0 ||
    (state.vllNumber && state.vllNumber !== '1') ||
    Boolean(state.vergeetNietMinimized) ||
    state.showAstronaut === false;

  const url = new URL(window.location.href);
  if (hasContent) {
    url.searchParams.set(URL_PARAM, encodeBase64Url(JSON.stringify(state)));
  } else {
    url.searchParams.delete(URL_PARAM);
  }

  try {
    window.history.replaceState(null, '', url.toString());
  } catch {
    // Ignore history replace restrictions
  }

  return url.toString();
}

const PREFS_KEY = 'boekentasmaatje_quick_prefs_v1';

export interface QuickPrefs {
  pinnedIds: string[];
  usageCounts: Record<string, number>;
}

const DEFAULT_PINNED_IDS = [
  'huistaak',
  'veilig-en-vlot',
  'huiswerkmap',
  'agenda',
  'werkboekje-vll',
  'rekenroute',
];

export function loadQuickPrefs(): QuickPrefs {
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<QuickPrefs>;
      const pinnedIds = Array.isArray(parsed.pinnedIds)
        ? parsed.pinnedIds.filter((id): id is string => typeof id === 'string')
        : DEFAULT_PINNED_IDS;
      const usageCounts =
        parsed.usageCounts && typeof parsed.usageCounts === 'object'
          ? parsed.usageCounts
          : {};
      return { pinnedIds, usageCounts };
    }
  } catch {
    // Ignore storage read errors
  }
  return { pinnedIds: DEFAULT_PINNED_IDS, usageCounts: {} };
}

export function saveQuickPrefs(prefs: QuickPrefs): void {
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage write errors
  }
}
