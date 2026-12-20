"use client";

import Image from "next/image";
import { pizzaDiameters } from "@/lib/Data/Data";

export type Size = "small" | "medium" | "family";

export const sizes: Size[] = ["small", "medium", "family"];

const pizzaAngle: Record<Size, number> = { small: -50, medium: 0, family: 50 };

type SizeSelectorProps = {
  size: Size;
  onChange: (size: Size) => void;
  labels: Record<Size, string>;
  legend: string;
};

export const SizeSelector = ({
  size,
  onChange,
  labels,
  legend,
}: SizeSelectorProps) => (
  <fieldset className="relative grid grid-cols-3 rounded-full bg-[#f3e2c8] p-1">
    <legend className="sr-only">{legend}</legend>
    <span
      aria-hidden="true"
      className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-[#b91c1c] transition-transform duration-[250ms] ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none"
      style={{ transform: `translateX(${sizes.indexOf(size) * 100}%)` }}
    />
    {sizes.map((item) => (
      <label
        key={item}
        className={`relative flex min-h-[3.25rem] cursor-pointer flex-col items-center justify-center whitespace-nowrap rounded-full px-1 text-sm font-bold leading-tight transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#211713] sm:px-5 ${
          item === size ? "text-white" : "text-[#5f4b3f]"
        }`}
      >
        <input
          type="radio"
          name="pizza-size"
          value={item}
          checked={item === size}
          onChange={() => onChange(item)}
          className="sr-only"
        />
        {labels[item]}
        <span className="text-xs font-semibold tabular-nums">
          {pizzaDiameters[item]} cm
        </span>
      </label>
    ))}
  </fieldset>
);

// Drawn in the real proportions. Clipped, because the corners of the turned
// image would widen the page on phones.
export const SizedPizza = ({ size }: { size: Size }) => (
  <div className="relative aspect-square w-full overflow-hidden rounded-full">
    <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#d8c3a2]" />
    <div
      data-testid="size-pizza"
      className="absolute inset-[3%] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
      style={{
        transform: `rotate(${pizzaAngle[size]}deg) scale(${pizzaDiameters[size] / pizzaDiameters.family})`,
      }}
    >
      <Image
        src="/images/pizza-cutout-fejza.webp"
        alt=""
        width={900}
        height={900}
        sizes="320px"
        className="h-full w-full"
      />
    </div>
  </div>
);
