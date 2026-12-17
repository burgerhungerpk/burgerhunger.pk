"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DELIVERY_FEE, type OrderMode } from "@/lib/whatsappOrder";

export type CartLine = {
  id: string;
  name: string;
  price: number;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  instructions: string;
  customerName: string;
  customerPhone: string;
  address: string;
  mode: OrderMode;
};

type CartContextValue = {
  lines: CartLine[];
  instructions: string;
  customerName: string;
  customerPhone: string;
  address: string;
  mode: OrderMode;
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  setInstructions: (value: string) => void;
  setCustomerName: (value: string) => void;
  setCustomerPhone: (value: string) => void;
  setAddress: (value: string) => void;
  setMode: (mode: OrderMode) => void;
  addItem: (item: { id: string; name: string; price: number }) => void;
  changeQty: (id: string, delta: number) => void;
};

const STORAGE_KEY = "bh-cart";

const emptyState: CartState = {
  lines: [],
  instructions: "",
  customerName: "",
  customerPhone: "",
  address: "",
  mode: "delivery",
};

const CartContext = createContext<CartContextValue | null>(null);

function normalizePhone(value: string) {
  return value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 10);
}

function readStoredCart(): CartState {
  if (typeof window === "undefined") return emptyState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as Partial<CartState> & {
      altPhone?: string;
    };
    const lines = Array.isArray(parsed.lines)
      ? parsed.lines.filter(
          (line): line is CartLine =>
            Boolean(line) &&
            typeof line.id === "string" &&
            typeof line.name === "string" &&
            typeof line.price === "number" &&
            typeof line.qty === "number" &&
            line.qty > 0,
        )
      : [];
    const phoneSource =
      typeof parsed.customerPhone === "string"
        ? parsed.customerPhone
        : typeof parsed.altPhone === "string"
          ? parsed.altPhone
          : "";
    return {
      lines,
      instructions:
        typeof parsed.instructions === "string" ? parsed.instructions : "",
      customerName:
        typeof parsed.customerName === "string" ? parsed.customerName : "",
      customerPhone: normalizePhone(phoneSource),
      address: typeof parsed.address === "string" ? parsed.address : "",
      mode: parsed.mode === "pickup" ? "pickup" : "delivery",
    };
  } catch {
    return emptyState;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CartState>(emptyState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStoredCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, state]);

  const setInstructions = useCallback((instructions: string) => {
    setState((prev) => ({ ...prev, instructions }));
  }, []);

  const setCustomerName = useCallback((customerName: string) => {
    setState((prev) => ({ ...prev, customerName }));
  }, []);

  const setCustomerPhone = useCallback((customerPhone: string) => {
    setState((prev) => ({
      ...prev,
      customerPhone: normalizePhone(customerPhone),
    }));
  }, []);

  const setAddress = useCallback((address: string) => {
    setState((prev) => ({ ...prev, address }));
  }, []);

  const setMode = useCallback((mode: OrderMode) => {
    setState((prev) => ({ ...prev, mode }));
  }, []);

  const addItem = useCallback(
    (item: { id: string; name: string; price: number }) => {
      setState((prev) => {
        const existing = prev.lines.find((line) => line.id === item.id);
        const lines = existing
          ? prev.lines.map((line) =>
              line.id === item.id ? { ...line, qty: line.qty + 1 } : line,
            )
          : [...prev.lines, { ...item, qty: 1 }];
        return { ...prev, lines };
      });
    },
    [],
  );

  const changeQty = useCallback((id: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      lines: prev.lines
        .map((line) =>
          line.id === id ? { ...line, qty: line.qty + delta } : line,
        )
        .filter((line) => line.qty > 0),
    }));
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = state.lines.reduce((sum, line) => sum + line.qty, 0);
    const subtotal = state.lines.reduce(
      (sum, line) => sum + line.price * line.qty,
      0,
    );
    const deliveryFee = state.mode === "delivery" ? DELIVERY_FEE : 0;
    return {
      lines: state.lines,
      instructions: state.instructions,
      customerName: state.customerName,
      customerPhone: state.customerPhone,
      address: state.address,
      mode: state.mode,
      itemCount,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      setInstructions,
      setCustomerName,
      setCustomerPhone,
      setAddress,
      setMode,
      addItem,
      changeQty,
    };
  }, [
    state,
    setInstructions,
    setCustomerName,
    setCustomerPhone,
    setAddress,
    setMode,
    addItem,
    changeQty,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error("useCart must be used within CartProvider");
  }
  return value;
}
