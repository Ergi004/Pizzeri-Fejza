import { Locale } from "@/lib/i18n";

type LocalizedText = Record<Locale, string>;

// In centimetres.
export const pizzaDiameters = { small: 26, medium: 33, family: 40 };

export const menuItems = {
  pizza: [
    {
      name: {
        al: "Pizza Margarita",
        en: "Margherita Pizza",
        it: "Pizza Margherita",
      },
      sizes: { small: "120 Lekë", medium: "300 Lekë", family: "450 Lekë" },
    },
    {
      name: {
        al: "Pizza me Proshutë",
        en: "Ham Pizza",
        it: "Pizza con Prosciutto",
      },
      sizes: { small: "150 Lekë", medium: "350 Lekë", family: "550 Lekë" },
    },
    {
      name: {
        al: "Pizza me Ullinj",
        en: "Olive Pizza",
        it: "Pizza con Olive",
      },
      sizes: { small: "150 Lekë", medium: "350 Lekë", family: "550 Lekë" },
    },
    {
      name: {
        al: "Pizza me Kërpudha",
        en: "Mushroom Pizza",
        it: "Pizza con Funghi",
      },
      sizes: { small: "150 Lekë", medium: "350 Lekë", family: "600 Lekë" },
    },
    {
      name: {
        al: "Pizza me Proshutë dhe Ullinj",
        en: "Ham and Olive Pizza",
        it: "Pizza con Prosciutto e Olive",
      },
      sizes: { small: "170 Lekë", medium: "400 Lekë", family: "650 Lekë" },
    },
    {
      name: {
        al: "Pizza me Proshutë e Kërpudha",
        en: "Ham and Mushroom Pizza",
        it: "Pizza con Prosciutto e Funghi",
      },
      sizes: { small: "170 Lekë", medium: "400 Lekë", family: "700 Lekë" },
    },
    {
      name: {
        al: "Pizza Pikante",
        en: "Spicy Pizza",
        it: "Pizza Piccante",
      },
      sizes: { small: "170 Lekë", medium: "400 Lekë", family: "650 Lekë" },
    },
    {
      name: {
        al: "Pizza Mix",
        en: "Mixed Pizza",
        it: "Pizza Mista",
      },
      sizes: { small: "170 Lekë", medium: "400 Lekë", family: "700 Lekë" },
    },
    {
      name: {
        al: "Pizza me Ton",
        en: "Tuna Pizza",
        it: "Pizza con Tonno",
      },
      sizes: { small: "170 Lekë", medium: "400 Lekë", family: "650 Lekë" },
    },
    {
      name: {
        al: "Pizza Vegjetariane",
        en: "Vegetarian Pizza",
        it: "Pizza Vegetariana",
      },
      sizes: { small: "170 Lekë", medium: "400 Lekë", family: "700 Lekë" },
    },
    {
      name: {
        al: "Pizza Pana Proshutë",
        en: "Cream and Ham Pizza",
        it: "Pizza Panna e Prosciutto",
      },
      sizes: { small: "170 Lekë", medium: "400 Lekë", family: "700 Lekë" },
    },
    {
      name: {
        al: "Pizza 4 Stinët",
        en: "Four Seasons Pizza",
        it: "Pizza 4 Stagioni",
      },
      sizes: { small: "170 Lekë", medium: "400 Lekë", family: "700 Lekë" },
    },
    {
      name: {
        al: "Pizza 4 Djathrat",
        en: "Four Cheese Pizza",
        it: "Pizza 4 Formaggi",
      },
      sizes: { small: "170 Lekë", medium: "400 Lekë", family: "700 Lekë" },
    },
    {
      name: {
        al: "Pizza Ton Kërpudha",
        en: "Tuna and Mushroom Pizza",
        it: "Pizza Tonno e Funghi",
      },
      sizes: { small: "200 Lekë", medium: "450 Lekë", family: "750 Lekë" },
    },
    {
      name: {
        al: "Pizza Pikante me Kërpudha",
        en: "Spicy Mushroom Pizza",
        it: "Pizza Piccante con Funghi",
      },
      sizes: { small: "200 Lekë", medium: "450 Lekë", family: "750 Lekë" },
    },
    {
      name: {
        al: "Pizza Lacrema",
        en: "La Crema Pizza",
        it: "Pizza La Crema",
      },
      sizes: { small: "200 Lekë", medium: "450 Lekë", family: "750 Lekë" },
    },
    {
      name: {
        al: "Pizza Speciale",
        en: "Special Pizza",
        it: "Pizza Speciale",
      },
      sizes: { small: "200 Lekë", medium: "450 Lekë", family: "750 Lekë" },
    },
  ],
  sanduiche: [
    {
      name: {
        al: "Sanduiç me Brumë Pice Normal",
        en: "Classic Pizza Dough Sandwich",
        it: "Panino Classico con Impasto Pizza",
      },
      price: "150 Lekë",
    },
    {
      name: {
        al: "Sanduiç me Brumë Pice Pikant",
        en: "Spicy Pizza Dough Sandwich",
        it: "Panino Piccante con Impasto Pizza",
      },
      price: "170 Lekë",
    },
    {
      name: {
        al: "Sanduiç me Brumë Pice Ton",
        en: "Tuna Pizza Dough Sandwich",
        it: "Panino al Tonno con Impasto Pizza",
      },
      price: "170 Lekë",
    },
    {
      name: {
        al: "Sanduiç me Brumë Pice Fshati",
        en: "Village Pizza Dough Sandwich",
        it: "Panino Rustico con Impasto Pizza",
      },
      price: "170 Lekë",
    },
    {
      name: {
        al: "Sanduiç me Brumë Pice 4 Djathrat",
        en: "Four Cheese Pizza Dough Sandwich",
        it: "Panino 4 Formaggi con Impasto Pizza",
      },
      price: "170 Lekë",
    },
    {
      name: {
        al: "Sanduiç me Brumë Pice Proshutë-Kërpudha",
        en: "Ham and Mushroom Pizza Dough Sandwich",
        it: "Panino Prosciutto e Funghi con Impasto Pizza",
      },
      price: "170 Lekë",
    },
    {
      name: {
        al: "Sanduiç me Brumë Pice Vegjetarian",
        en: "Vegetarian Pizza Dough Sandwich",
        it: "Panino Vegetariano con Impasto Pizza",
      },
      price: "170 Lekë",
    },
    {
      name: {
        al: "Sanduiç me Brumë Pice Ton-Kërpudha",
        en: "Tuna and Mushroom Pizza Dough Sandwich",
        it: "Panino Tonno e Funghi con Impasto Pizza",
      },
      price: "200 Lekë",
    },
    {
      name: {
        al: "Sanduiç me Brumë Pice Special",
        en: "Special Pizza Dough Sandwich",
        it: "Panino Speciale con Impasto Pizza",
      },
      price: "200 Lekë",
    },
    {
      name: {
        al: "Sanduiç me Brumë Pice La Crema",
        en: "La Crema Pizza Dough Sandwich",
        it: "Panino La Crema con Impasto Pizza",
      },
      price: "200 Lekë",
    },
  ],
} satisfies {
  pizza: Array<{ name: LocalizedText; sizes: { small: string; medium: string; family: string } }>;
  sanduiche: Array<{ name: LocalizedText; price: string }>;
};
