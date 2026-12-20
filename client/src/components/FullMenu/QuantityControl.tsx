import { FaMinus, FaPlus } from "react-icons/fa";

type QuantityControlProps = {
  quantity: number;
  onChange: (amount: number) => void;
  addLabel: string;
  removeLabel: string;
};

const buttonClass =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm transition active:scale-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

export const QuantityControl = ({
  quantity,
  onChange,
  addLabel,
  removeLabel,
}: QuantityControlProps) => (
  <div className="flex shrink-0 items-center">
    {quantity > 0 && (
      <>
        <button
          type="button"
          onClick={() => onChange(-1)}
          aria-label={removeLabel}
          className={`quantity-in ${buttonClass} border border-[#b59a7a]`}
        >
          <FaMinus aria-hidden="true" />
        </button>
        <span
          key={quantity}
          className="price-in w-9 text-center text-lg font-black tabular-nums"
        >
          {quantity}
        </span>
      </>
    )}
    <button
      type="button"
      onClick={() => onChange(1)}
      aria-label={addLabel}
      className={`${buttonClass} bg-[#f6c453] text-[#211713] hover:bg-[#ffd878]`}
    >
      <FaPlus aria-hidden="true" />
    </button>
  </div>
);
