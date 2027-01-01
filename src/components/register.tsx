"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { checkout } from "@/app/actions";
import { AddIcon, CloseIcon, RemoveIcon, ShoppingCartIcon } from "@/components/icons";
import { formatCents } from "@/lib/money";
import type { Product } from "@/lib/pos";

type Line = { product: Product; count: number };

export function Register({ products }: { products: Product[] }) {
  const router = useRouter();
  const [qty, setQty] = useState<Record<number, number>>({});
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const lock = useRef(false);
  const sheet = useRef<HTMLDialogElement>(null);

  const lines: Line[] = products
    .filter((product) => (qty[product.id] ?? 0) > 0)
    .map((product) => ({ product, count: qty[product.id] ?? 0 }));
  const total = lines.reduce((sum, line) => sum + line.product.priceCents * line.count, 0);
  const itemCount = lines.reduce((sum, line) => sum + line.count, 0);
  const itemLabel = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;

  function add(product: Product) {
    setError(null);
    setQty((current) => {
      const next = (current[product.id] ?? 0) + 1;
      if (next > product.stock || next > 999) return current;
      return { ...current, [product.id]: next };
    });
  }

  function change(product: Product, delta: number) {
    setError(null);
    setQty((current) => {
      const next = (current[product.id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...current };
        delete copy[product.id];
        return copy;
      }
      if (next > product.stock || next > 999) return current;
      return { ...current, [product.id]: next };
    });
  }

  function charge() {
    if (lock.current || lines.length === 0) return;
    lock.current = true;
    setError(null);
    const payload = lines.map((line) => ({ productId: line.product.id, qty: line.count }));
    startTransition(async () => {
      try {
        const result = await checkout(payload);
        if ("error" in result) {
          setError(result.error);
          return;
        }
        setQty({});
        sheet.current?.close();
        router.push(`/receipt/${result.saleId}`);
      } finally {
        lock.current = false;
      }
    });
  }

  const cart = (
    <Cart lines={lines} total={total} error={error} pending={pending} onChange={change} onCharge={charge} />
  );

  return (
    <div className="pb-28 expanded:pb-0">
      <div className="grid gap-4 expanded:grid-cols-[minmax(0,1fr)_360px]">
        <div className="grid grid-cols-2 gap-3 medium:grid-cols-3">
          {products.map((product) => (
            <button
              key={product.id}
              type="button"
              disabled={product.stock < 1}
              onClick={() => add(product)}
              className="card-outlined state-layer flex cursor-pointer flex-col items-start p-4 text-left"
            >
              <span className="text-title-medium">{product.name}</span>
              <span className="mt-1 text-body-medium text-on-surface-variant">
                {formatCents(product.priceCents)} · {product.stock} left
              </span>
            </button>
          ))}
        </div>
        <aside aria-label="Cart" className="card-outlined hidden h-fit p-4 expanded:block">
          <h2 className="text-title-large">Cart</h2>
          {cart}
        </aside>
      </div>

      <p className="sr-only" aria-live="polite">
        {itemLabel}, total {formatCents(total)}
      </p>

      <div className="no-print fixed inset-x-0 bottom-0 z-10 flex min-h-20 flex-col justify-center gap-1 bg-surface-container px-4 py-3 shadow-level2 expanded:hidden">
        {error ? (
          <p role="alert" className="text-body-medium text-error">
            {error}
          </p>
        ) : null}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => sheet.current?.showModal()}
            className="button button-text min-w-0 flex-1 justify-start"
          >
            <ShoppingCartIcon />
            <span className="truncate">
              {itemLabel} · {formatCents(total)}
            </span>
          </button>
          <button
            type="button"
            onClick={charge}
            disabled={pending || lines.length === 0}
            className="button button-filled button-medium"
          >
            {pending ? "Recording…" : "Charge"}
          </button>
        </div>
      </div>

      <dialog
        ref={sheet}
        aria-label="Cart"
        className="bottom-sheet no-print"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="flex justify-center pt-4 pb-2" aria-hidden="true">
          <div className="bottom-sheet-handle" />
        </div>
        <div className="px-4 pb-6">
          <div className="flex h-14 items-center justify-between">
            <h2 className="text-title-large">Cart</h2>
            <button
              type="button"
              aria-label="Close cart"
              onClick={() => sheet.current?.close()}
              className="icon-button"
            >
              <CloseIcon />
            </button>
          </div>
          {cart}
        </div>
      </dialog>
    </div>
  );
}

type CartProps = {
  lines: Line[];
  total: number;
  error: string | null;
  pending: boolean;
  onChange: (product: Product, delta: number) => void;
  onCharge: () => void;
};

function Cart({ lines, total, error, pending, onChange, onCharge }: CartProps) {
  return (
    <>
      {lines.length === 0 ? (
        <p className="mt-2 text-body-medium text-on-surface-variant">Tap a product to add it.</p>
      ) : null}
      <ul className="mt-2 flex flex-col">
        {lines.map((line) => (
          <li key={line.product.id} className="flex min-h-18 items-center justify-between gap-3 py-2">
            <div className="min-w-0">
              <div className="truncate text-body-large">{line.product.name}</div>
              <div className="text-body-medium text-on-surface-variant">
                {formatCents(line.product.priceCents * line.count)}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={`Decrease ${line.product.name}`}
                onClick={() => onChange(line.product, -1)}
                className="icon-button icon-button-outlined"
              >
                <RemoveIcon />
              </button>
              <span className="w-8 text-center text-title-medium">{line.count}</span>
              <button
                type="button"
                aria-label={`Increase ${line.product.name}`}
                disabled={line.count >= line.product.stock || line.count >= 999}
                onClick={() => onChange(line.product, 1)}
                className="icon-button icon-button-outlined"
              >
                <AddIcon />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex items-center justify-between border-t border-outline-variant pt-4 text-title-large">
        <span>Total</span>
        <span>{formatCents(total)}</span>
      </div>
      {error ? (
        <p role="alert" className="mt-3 text-body-medium text-error">
          {error}
        </p>
      ) : null}
      <button
        type="button"
        onClick={onCharge}
        disabled={pending || lines.length === 0}
        className="button button-filled button-medium mt-4 w-full"
      >
        {pending ? "Recording…" : "Charge"}
      </button>
    </>
  );
}
