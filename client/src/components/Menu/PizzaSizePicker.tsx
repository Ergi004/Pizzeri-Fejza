"use client";

import { useState } from "react";
import { Size, SizedPizza, SizeSelector } from "./PizzaSize";

type PizzaSizePickerProps = {
  title: string;
  sizesLabel: string;
  labels: Record<Size, string>;
  pizzas: { name: string; sizes: Record<Size, string> }[];
};

export const PizzaSizePicker = ({
  title,
  sizesLabel,
  labels,
  pizzas,
}: PizzaSizePickerProps) => {
  const [size, setSize] = useState<Size>("medium");

  return (
    <div className="flex h-full flex-col rounded-3xl bg-[#fff7ed] p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <h3 className="text-2xl font-black text-[#211713]">{title}</h3>
        <SizeSelector
          size={size}
          onChange={setSize}
          labels={labels}
          legend={sizesLabel}
        />
      </div>

      <div className="mt-6 grid flex-1 items-center gap-6 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] sm:gap-8">
        <div className="mx-auto w-full max-w-[19rem]">
          <SizedPizza size={size} />
        </div>

        <ul className="divide-y divide-[#ead7b7]">
          {pizzas.map((pizza, index) => (
            <li
              key={pizza.name}
              className="flex items-center justify-between gap-4 py-4"
            >
              <span className="font-bold text-[#211713]">{pizza.name}</span>
              <span
                key={size}
                className="price-in shrink-0 text-lg font-black tabular-nums text-[#b91c1c]"
                style={{ animationDelay: `${index * 35}ms` }}
              >
                {pizza.sizes[size]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
