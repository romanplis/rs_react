import type { ChangeEvent } from 'react';

export const MAX_QUANTITY = 99;

interface QuantityControlProps {
  label: string;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onChange: (quantity: number) => void;
}

export function QuantityControl({
  label,
  quantity,
  onIncrement,
  onDecrement,
  onChange,
}: QuantityControlProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    if (value === '') {
      return;
    }
    const parsed = Math.trunc(Number(value));
    if (Number.isFinite(parsed)) {
      onChange(parsed);
    }
  };

  return (
    <div className="quantity">
      <button type="button" aria-label={`Decrease quantity of ${label}`} onClick={onDecrement}>
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        max={MAX_QUANTITY}
        value={quantity}
        aria-label={`Quantity of ${label}`}
        onChange={handleChange}
      />
      <button
        type="button"
        aria-label={`Increase quantity of ${label}`}
        onClick={onIncrement}
        disabled={quantity >= MAX_QUANTITY}
      >
        +
      </button>
    </div>
  );
}
