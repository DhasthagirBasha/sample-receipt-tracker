"use client";

import { useEffect, useRef } from "react";

interface BarcodeInputProps {
  barcode: string;
  remarks: string;
  onBarcodeChange: (value: string) => void;
  onRemarksChange: (value: string) => void;
  onSave: () => void;
}

export default function BarcodeInput({
  barcode,
  remarks,
  onBarcodeChange,
  onRemarksChange,
  onSave,
}: BarcodeInputProps) {
  const barcodeRef = useRef<HTMLInputElement>(null);

useEffect(() => {
  barcodeRef.current?.focus();
}, [barcode]);

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold mb-6">Barcode Entry</h2>

      <div className="space-y-4">
        <div>
          <label className="block font-medium mb-2">
            Barcode
          </label>

         <input
  ref={barcodeRef}
  autoFocus
  type="text"
  value={barcode}
  onChange={(e) => onBarcodeChange(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSave();
    }
  }}
  placeholder="Scan or type barcode"
  className="w-full border rounded-lg p-3"
/>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Remarks (Optional)
          </label>

          <textarea
            rows={3}
            value={remarks}
            onChange={(e) => onRemarksChange(e.target.value)}
            className="w-full border rounded-lg p-3"
          />
        </div>

        <button
          onClick={onSave}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          Save Sample
        </button>
      </div>
    </div>
  );
}