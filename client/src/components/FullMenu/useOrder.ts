"use client";

import { useEffect, useState } from "react";
import { menuItems } from "@/lib/Data/Data";
import type { Locale } from "@/lib/i18n";
import { Size, sizes } from "@/components/Menu/PizzaSize";

export type OrderItem = {
  key: string;
  name: Record<Locale, string>;
  size: Size | null;
  price: number;
};

// Kept for the visit, so changing language or page does not empty the order.
const storageKey = "pizzeria-fejza-order";
const maxQuantity = 50;

// English names identify items, so reordering the menu cannot mix them up.
export const pizzaKey = (name: string, size: Size) => `${name}|${size}`;

export const toPrice = (price: string) => Number.parseInt(price, 10);

const allItems: OrderItem[] = [
  ...menuItems.pizza.flatMap((item) =>
    sizes
      .filter((size) => item.sizes[size] !== "-")
      .map((size) => ({
        key: pizzaKey(item.name.en, size),
        name: item.name,
        size,
        price: toPrice(item.sizes[size]),
      }))
  ),
  ...menuItems.sanduiche.map((item) => ({
    key: item.name.en,
    name: item.name,
    size: null,
    price: toPrice(item.price),
  })),
];

const readStored = (): Record<string, number> => {
  try {
    const stored = JSON.parse(sessionStorage.getItem(storageKey) || "{}");

    return Object.fromEntries(
      allItems
        .map(({ key }) => [key, stored?.[key]])
        .filter(
          ([, count]) =>
            Number.isInteger(count) && count > 0 && count <= maxQuantity
        )
    );
  } catch {
    return {};
  }
};

export const useOrder = () => {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  useEffect(() => setQuantities(readStored()), []);

  const change = (key: string, amount: number) => {
    const count = Math.min(
      maxQuantity,
      Math.max(0, (quantities[key] ?? 0) + amount)
    );
    const next = { ...quantities, [key]: count };

    setQuantities(next);

    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Storage is blocked: the order still works until the page is left.
    }
  };

  const lines = allItems
    .filter(({ key }) => quantities[key] > 0)
    .map((item) => ({ ...item, quantity: quantities[item.key] }));

  return {
    lines,
    change,
    quantityOf: (key: string) => quantities[key] ?? 0,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    total: lines.reduce((sum, line) => sum + line.quantity * line.price, 0),
  };
};

export type Order = ReturnType<typeof useOrder>;
