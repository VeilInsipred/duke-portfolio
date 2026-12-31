"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-ghost !py-2.5 !text-[0.8rem]">
      <Printer className="h-4 w-4" />
      Print
    </button>
  );
}
