"use client";

import { useEffect, useRef, useState } from "react";
import BarcodeScanner from "./BarcodeScanner";

interface BarcodeInputProps {
  barcode: string;
  remarks: string;
  onBarcodeChange: (value: string) => void;
  onRemarksChange: (value: string) => void;
  onSave: () => void;
  onScan: (barcode: string) => void;
}

export default function BarcodeInput({
  barcode,
  remarks,
  onBarcodeChange,
  onRemarksChange,
  onSave,
}: BarcodeInputProps) {

  const barcodeRef = useRef<HTMLInputElement>(null);

  const [showScanner, setShowScanner] = useState(false);

  useEffect(() => {
    barcodeRef.current?.focus();
  }, [barcode]);

  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-xl font-bold mb-6">
        Barcode Entry
      </h2>

      <div className="space-y-4">

        {/* Scan Button */}

        <button
          type="button"
          onClick={() => setShowScanner(true)}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
        >
          📷 Scan Barcode
        </button>

        {/* Camera */}

        {showScanner && (

          <div className="border rounded-lg p-2">

            <BarcodeScanner
              onScan={(code) => {

                onBarcodeChange(code);

                setShowScanner(false);

                barcodeRef.current?.focus();

              }}
            />

            <button
              className="mt-3 w-full bg-red-500 text-white rounded-lg py-2"
              onClick={() => setShowScanner(false)}
            >
              Close Camera
            </button>

          </div>

        )}

        {/* Barcode */}

        <div>

          <label className="block font-medium mb-2">
            Barcode
          </label>

          <input
            ref={barcodeRef}
            autoFocus
            type="text"
            value={barcode}
            onChange={(e) =>
              onBarcodeChange(e.target.value)
            }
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

        {/* Remarks */}

        <div>

          <label className="block font-medium mb-2">
            Remarks (Optional)
          </label>

          <textarea
            rows={3}
            value={remarks}
            onChange={(e) =>
              onRemarksChange(e.target.value)
            }
            className="w-full border rounded-lg p-3"
          />

        </div>

        {/* Save */}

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