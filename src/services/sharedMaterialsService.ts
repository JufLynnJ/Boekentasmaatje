import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type { AccentTheme, BoardItem, IconKey, ItemCategory } from '../types/board';

const COLLECTION_PATH = 'shared_materials';

interface SharedMaterialDoc {
  id: string;
  label: string;
  subtitle: string;
  category: ItemCategory;
  icon: IconKey;
  accent: AccentTheme;
  coverImage: string;
  authorUid: string;
  authorName: string;
  isShared: boolean;
  createdAt?: Timestamp;
}

export interface PublishMaterialInput {
  label: string;
  subtitle?: string;
  category: ItemCategory;
  icon: IconKey;
  accent: AccentTheme;
  coverImage?: string;
}

function sanitizeLabel(input: string): string {
  return input.trim().slice(0, 50);
}

function sanitizeSubtitle(input?: string): string {
  return (input ?? '').trim().slice(0, 40);
}

function getSafeAuthorName(): string {
  const raw = auth.currentUser?.displayName?.trim() || 'Leerkracht';
  const firstWord = raw.split(/\s+/)[0] || 'Leerkracht';
  return firstWord.slice(0, 60);
}

export function subscribeSharedMaterials(
  onData: (items: BoardItem[]) => void,
  onError?: (err: Error) => void
): () => void {
  const q = query(collection(db, COLLECTION_PATH), where('isShared', '==', true));

  return onSnapshot(
    q,
    (snapshot) => {
      const docs: { item: BoardItem; millis: number }[] = [];

      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as Partial<SharedMaterialDoc>;
        if (!data.id || !data.label) return;

        docs.push({
          item: {
            id: data.id,
            label: data.label,
            subtitle: data.subtitle || undefined,
            category: (data.category as ItemCategory) || 'extra',
            icon: (data.icon as IconKey) || 'custom_ster',
            accent: (data.accent as AccentTheme) || 'slate',
            coverImage: data.coverImage || undefined,
            isCustom: true,
            isShared: true,
            authorUid: data.authorUid,
            authorName: data.authorName || 'Leerkracht',
          },
          millis: data.createdAt?.toMillis?.() ?? 0,
        });
      });

      docs.sort((a, b) => b.millis - a.millis);
      onData(docs.map((entry) => entry.item));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, COLLECTION_PATH);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function publishSharedMaterial(input: PublishMaterialInput): Promise<BoardItem> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Log eerst in met Google om materiaal te delen met iedereen.');
  }

  const materialId = `shared-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const label = sanitizeLabel(input.label);
  if (!label) {
    throw new Error('Geef een naam op voor het materiaal.');
  }

  const subtitle = sanitizeSubtitle(input.subtitle);
  const coverImage = (input.coverImage ?? '').trim();
  if (coverImage.length > 150000) {
    throw new Error('De gekozen afbeelding is te groot.');
  }

  const authorName = getSafeAuthorName();
  const payload = {
    id: materialId,
    label,
    subtitle,
    category: input.category,
    icon: input.icon,
    accent: input.accent,
    coverImage,
    authorUid: user.uid,
    authorName,
    isShared: true,
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, COLLECTION_PATH, materialId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${COLLECTION_PATH}/${materialId}`);
  }

  return {
    id: materialId,
    label,
    subtitle: subtitle || undefined,
    category: input.category,
    icon: input.icon,
    accent: input.accent,
    coverImage: coverImage || undefined,
    isCustom: true,
    isShared: true,
    authorUid: user.uid,
    authorName,
  };
}

export async function deleteSharedMaterial(materialId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, COLLECTION_PATH, materialId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${COLLECTION_PATH}/${materialId}`);
  }
}
