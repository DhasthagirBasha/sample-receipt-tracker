"use client";

import { useEffect, useState } from "react";

import ReceiptForm from "@/components/receipt/ReceiptForm";
import StorageCard from "@/components/receipt/StorageCard";
import BarcodeInput from "@/components/receipt/BarcodeInput";
import PendingSamples from "@/components/receipt/PendingSamples";
import { getStorageStatus } from "@/lib/storage-status";

import { getNextBagId } from "@/lib/bag";
import { saveToGoogleSheet } from "@/lib/google-sheet";
import { checkBarcode } from "@/lib/barcode";

type PendingSample = {
  receiptDate: string;
  receiver: string;
  freezer: string;
  rack: string;
  bagId: string;
  barcode: string;
  remarks: string;
};

export default function ReceivePage() {

  // ----------------------------
  // Barcode
  // ----------------------------
  const [barcode, setBarcode] = useState("");
  const [remarks, setRemarks] = useState("");

  // ----------------------------
  // Receipt Details
  // ----------------------------
  const [receiver, setReceiver] = useState("Vimal");
  const [freezer, setFreezer] = useState("Freezer No:28 (-70°C)");
  const [rack, setRack] = useState("Rack01");

  const [receiptDate, setReceiptDate] = useState(
    new Date().toISOString().slice(0, 16)
  );

  // ----------------------------
  // Session
  // ----------------------------
  const [sessionStarted, setSessionStarted] = useState(false);

  // ----------------------------
  // Storage
  // ----------------------------
  const [currentBag, setCurrentBag] = useState("BAG-001");
  const [bagCount, setBagCount] = useState(0);
  const [totalSamples, setTotalSamples] = useState(0);

  // ----------------------------
  // Pending Samples
  // ----------------------------
  const [pendingSamples, setPendingSamples] =
    useState<PendingSample[]>([]);

  // ----------------------------
  // Messages
  // ----------------------------
  const [message, setMessage] = useState("");

  const [messageType, setMessageType] = useState<
    "" | "success" | "warning" | "error"
  >("");

useEffect(() => {
  async function loadStorage() {
    try {
      const data = await getStorageStatus();

      setCurrentBag(data.currentBag || "BAG-001");
      setBagCount(Number(data.bagCount) || 0);
      setTotalSamples(Number(data.totalSamples) || 0);

    } catch (err) {
      console.error(err);
    }
  }

  loadStorage();
}, []);

  // Auto hide messages
  useEffect(() => {

    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 3000);

    return () => clearTimeout(timer);

  }, [message]);

  useEffect(() => {

  async function loadStorage() {

    const data = await getStorageStatus();

   console.log("Storage Status API:", data);

    setCurrentBag(data.currentBag || "BAG-001");
    setBagCount(Number(data.bagCount) || 0);
    setTotalSamples(Number(data.totalSamples) || 0);

  }

  loadStorage();

}, []);

  // =====================================================
  // Add Sample To Pending List
  // =====================================================
  async function handleSave() {

    // Session started?
    if (!sessionStarted) {

      setMessage("Please click Start Session.");
      setMessageType("warning");
      return;

    }

    // Barcode entered?
    if (!barcode.trim()) {

      setMessage("Please scan a barcode.");
      setMessageType("warning");
      return;

    }

    // Duplicate in pending list?
    if (
      pendingSamples.some(
        sample =>
          sample.barcode.trim() === barcode.trim()
      )
    ) {

      setMessage("Duplicate barcode in pending list.");
      setMessageType("warning");

      setBarcode("");
      setRemarks("");

      return;

    }

    // Duplicate in Google Sheet?
    const dbResult = await checkBarcode(barcode);

    if (dbResult.exists) {

      setMessage(
        `Barcode already exists in ${dbResult.bagId}`
      );

      setMessageType("warning");

      setBarcode("");
      setRemarks("");

      return;

    }

    // Add sample
    const sample: PendingSample = {

      receiptDate,
      receiver,
      freezer,
      rack,

      bagId: "",

      barcode,
      remarks,

    };

    setPendingSamples(prev => [...prev, sample]);

    setBarcode("");
    setRemarks("");

    setMessage("Sample added to pending list.");
    setMessageType("success");

  }

  // =====================================================
  // Save All Samples
  // =====================================================
  async function saveAllSamples() {

  if (pendingSamples.length === 0) {
    setMessage("No pending samples to save.");
    setMessageType("warning");
    return;
  }

  let nextBag = currentBag;
  let nextBagCount = bagCount;
  let total = totalSamples;

  for (const sample of pendingSamples) {

    // If current bag is full, move to next bag
    if (nextBagCount >= 50) {
      nextBag = getNextBagId(nextBag);
      nextBagCount = 0;
    }

    sample.bagId = nextBag;

    const success = await saveToGoogleSheet(sample);

    if (!success) {
      setMessage(`Failed to save ${sample.barcode}`);
      setMessageType("error");
      return;
    }

    nextBagCount++;
    total++;
  }

  // Update UI
  setCurrentBag(nextBag);
  setBagCount(nextBagCount);
  setTotalSamples(total);

  setPendingSamples([]);
  setBarcode("");
  setRemarks("");

  setMessage(`${pendingSamples.length} sample(s) saved successfully.`);
  setMessageType("success");
}

// =====================================================
// Delete Pending Sample
// =====================================================

function deletePendingSample(index: number) {

  setPendingSamples(prev =>
    prev.filter((_, i) => i !== index)
  );

}

// =====================================================
// Clear Pending Samples
// =====================================================

function clearPendingSamples() {

  if (pendingSamples.length === 0) return;

  if (!confirm("Clear all pending samples?")) return;

  setPendingSamples([]);

  setMessage("Pending samples cleared.");
  setMessageType("success");

}

// =====================================================
// UI
// =====================================================
return (
  <main className="min-h-screen bg-slate-100 px-3 py-4">
    <div className="max-w-md mx-auto space-y-4 lg:max-w-5xl">

      {/* ===========================
          Status Message
      ============================ */}
      {message && (
        <div
          className={`rounded-lg p-3 font-semibold shadow text-center
            ${
              messageType === "success"
                ? "bg-green-600 text-white"
                : messageType === "warning"
                ? "bg-yellow-300 text-black"
                : messageType === "error"
                ? "bg-red-600 text-white"
                : "bg-blue-600 text-white"
            }
          `}
        >
          {message}
        </div>
      )}

      {/* ===========================
          Receipt Details
      ============================ */}

      <ReceiptForm
        receiptDate={receiptDate}
        receiver={receiver}
        freezer={freezer}
        rack={rack}
        setReceiptDate={setReceiptDate}
        setReceiver={setReceiver}
        setFreezer={setFreezer}
        setRack={setRack}
        sessionStarted={sessionStarted}
        setSessionStarted={setSessionStarted}
      />

      {/* ===========================
          Storage Details
      ============================ */}

      <StorageCard
        currentBag={currentBag}
        bagCount={bagCount}
        totalSamples={totalSamples}
      />

      {/* ===========================
          Barcode Scanner
      ============================ */}

     <BarcodeInput
     barcode={barcode}
     remarks={remarks}
     onBarcodeChange={setBarcode}
     onRemarksChange={setRemarks}
     onSave={handleSave}
     />

      {/* ===========================
          Pending Samples
      ============================ */}

      <PendingSamples
        samples={pendingSamples}
        onDelete={deletePendingSample}
        onClear={clearPendingSamples}
        onSaveAll={saveAllSamples}
      />

    </div>
  </main>
);
}