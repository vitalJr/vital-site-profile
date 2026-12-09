"use client";

/** Opens the browser print dialog (which also offers "Save as PDF"). */
export default function PrintButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.print()}>
      {label}
    </button>
  );
}
