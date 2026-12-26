"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

export interface QuoteItem {
  key: string;
  productId: string;
  modelCode: string;
  name: string;
  brandName: string;
  variantLabel?: string;
  unitLabel: string;
  quantity: number;
  note?: string;
}

interface AddQuoteInput {
  productId: string;
  modelCode: string;
  name: string;
  brandName: string;
  variantCode?: string;
  variantLabel?: string;
  unitLabel: string;
  quantity?: number;
  note?: string;
}

interface QuoteContextValue {
  items: QuoteItem[];
  isDrawerOpen: boolean;
  totalItems: number;
  totalUnits: number;
  lastAddedKey: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (input: AddQuoteInput) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearQuote: () => void;
}

const STORAGE_KEY = "montolite_rfq_basket_v1";
const QUOTE_EVENT = "montolite-rfq-basket-change";
const EMPTY_ITEMS: QuoteItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: QuoteItem[] = EMPTY_ITEMS;

function readStorageSnapshot(): QuoteItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_ITEMS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_ITEMS;
    return cachedParsed;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerSnapshot(): QuoteItem[] {
  return EMPTY_ITEMS;
}

function subscribeStorage(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) {
      callback();
    }
  };
  const onCustom = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener(QUOTE_EVENT, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(QUOTE_EVENT, onCustom);
  };
}

function writeStorage(nextItems: QuoteItem[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(nextItems);
    cachedRaw = raw;
    cachedParsed = nextItems;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(QUOTE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

const QuoteContext = createContext<QuoteContextValue | undefined>(undefined);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeStorage,
    readStorageSnapshot,
    getServerSnapshot
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedKey, setLastAddedKey] = useState<string | null>(null);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const toggleDrawer = useCallback(
    () => setIsDrawerOpen((prev) => !prev),
    []
  );

  const addItem = useCallback((input: AddQuoteInput) => {
    const qtyToAdd = Math.max(1, Math.round(input.quantity ?? 1));
    const key = input.variantCode
      ? `${input.productId}::${input.variantCode}`
      : input.productId;

    const current = readStorageSnapshot();
    const existing = current.find((item) => item.key === key);
    const next = existing
      ? current.map((item) =>
          item.key === key
            ? {
                ...item,
                quantity: item.quantity + qtyToAdd,
                note: input.note ?? item.note,
              }
            : item
        )
      : [
          ...current,
          {
            key,
            productId: input.productId,
            modelCode: input.variantCode ?? input.modelCode,
            name: input.name,
            brandName: input.brandName,
            variantLabel: input.variantLabel,
            unitLabel: input.unitLabel,
            quantity: qtyToAdd,
            note: input.note,
          },
        ];

    writeStorage(next);
    setLastAddedKey(key);
    window.setTimeout(() => {
      setLastAddedKey((curr) => (curr === key ? null : curr));
    }, 1800);
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const current = readStorageSnapshot();
    if (quantity <= 0 || Number.isNaN(quantity)) {
      writeStorage(current.filter((item) => item.key !== key));
      return;
    }
    writeStorage(
      current.map((item) =>
        item.key === key ? { ...item, quantity: Math.round(quantity) } : item
      )
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    const current = readStorageSnapshot();
    writeStorage(current.filter((item) => item.key !== key));
  }, []);

  const clearQuote = useCallback(() => {
    writeStorage(EMPTY_ITEMS);
  }, []);

  const totalItems = items.length;
  const totalUnits = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      isDrawerOpen,
      totalItems,
      totalUnits,
      lastAddedKey,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearQuote,
    }),
    [
      items,
      isDrawerOpen,
      totalItems,
      totalUnits,
      lastAddedKey,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearQuote,
    ]
  );

  return (
    <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuote must be used within a QuoteProvider");
  }
  return ctx;
}
