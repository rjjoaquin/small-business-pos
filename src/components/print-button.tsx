"use client";

import { PrintIcon } from "@/components/icons";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="button button-filled">
      <PrintIcon />
      Print
    </button>
  );
}
