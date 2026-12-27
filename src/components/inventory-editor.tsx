"use client";

import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import { addProduct, deleteProduct, saveProduct, type FormState } from "@/app/actions";
import { DeleteIcon } from "@/components/icons";
import { Snackbar, type Notice } from "@/components/snackbar";
import { TextField } from "@/components/text-field";
import { formatCents } from "@/lib/money";
import type { Product } from "@/lib/pos";

const initial: FormState = {};
const NOTICE_DURATION_MS = 4000;

export function InventoryEditor({ products }: { products: Product[] }) {
  const [state, action, pending] = useActionState(addProduct, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), NOTICE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [notice]);

  const showSaved = useCallback(() => setNotice({ text: "Saved.", id: Date.now() }), []);

  return (
    <div className="mt-6 flex flex-col gap-6">
      <form
        ref={formRef}
        action={action}
        className="card-outlined grid items-center gap-3 p-4 medium:grid-cols-[1fr_8rem_6rem_auto]"
      >
        <TextField label="Name" name="name" aria-label="New product name" required maxLength={60} />
        <TextField label="Price" name="price" aria-label="New product price" required inputMode="decimal" />
        <TextField
          label="Stock"
          name="stock"
          aria-label="New product stock"
          required
          inputMode="numeric"
          defaultValue={0}
        />
        <button type="submit" disabled={pending} className="button button-filled">
          Add
        </button>
        {state.error ? (
          <p role="alert" className="text-body-medium text-error medium:col-span-4">
            {state.error}
          </p>
        ) : null}
      </form>

      <ul className="flex flex-col gap-3">
        {products.map((product) => (
          <li key={product.id}>
            <ProductRow product={product} onSaved={showSaved} />
          </li>
        ))}
      </ul>

      <Snackbar notice={notice} onDismiss={() => setNotice(null)} />
    </div>
  );
}

function ProductRow({ product, onSaved }: { product: Product; onSaved: () => void }) {
  const [state, action, pending] = useActionState(saveProduct, initial);
  const dollars = `${Math.floor(product.priceCents / 100)}.${String(product.priceCents % 100).padStart(2, "0")}`;

  useEffect(() => {
    if (state.ok) onSaved();
  }, [state, onSaved]);

  return (
    <div className="card-outlined p-4">
      <form action={action} className="grid items-center gap-3 medium:grid-cols-[1fr_8rem_6rem_auto]">
        <input type="hidden" name="id" value={product.id} />
        <TextField
          label="Name"
          name="name"
          aria-label={`Name for ${product.name}`}
          required
          maxLength={60}
          defaultValue={product.name}
        />
        <TextField
          label="Price"
          name="price"
          aria-label={`Price for ${product.name}`}
          required
          inputMode="decimal"
          defaultValue={dollars}
        />
        <TextField
          label="Stock"
          name="stock"
          aria-label={`Stock for ${product.name}`}
          required
          inputMode="numeric"
          defaultValue={product.stock}
        />
        <button type="submit" disabled={pending} className="button button-outlined">
          Save
        </button>
        {state.error ? (
          <p role="alert" className="text-body-medium text-error medium:col-span-4">
            {state.error}
          </p>
        ) : null}
      </form>
      <form action={deleteProduct} className="mt-2">
        <input type="hidden" name="id" value={product.id} />
        <button type="submit" className="button button-text max-w-full text-error">
          <DeleteIcon />
          <span className="truncate">Remove {product.name}</span>
        </button>
      </form>
      <p className="mt-2 text-body-medium text-on-surface-variant">
        On the register: {formatCents(product.priceCents)}
      </p>
    </div>
  );
}
