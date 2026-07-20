"use client";

import { useEffect } from "react";

interface Props {
  onScan: (barcode: string) => void;
}

export default function BarcodeScanner({ onScan }: Props) {
  useEffect(() => {
    let scanner: any;

    async function startScanner() {
      const { Html5QrcodeScanner } = await import("html5-qrcode");

      scanner = new Html5QrcodeScanner(
        "reader",
        {
          fps: 10,
          qrbox: {
            width: 250,
            height: 250,
          },
        },
        false
      );

      scanner.render(
        (decodedText: string) => {
          onScan(decodedText);
          scanner.clear();
        },
        () => {}
      );
    }

    startScanner();

    return () => {
      if (scanner) {
        scanner.clear().catch(() => {});
      }
    };
  }, [onScan]);

  return (
    <div
      id="reader"
      className="w-full rounded-lg overflow-hidden"
    />
  );
}