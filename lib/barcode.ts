export interface BarcodeCheckResult {
  exists: boolean;
  receiptDate?: string;
  receiver?: string;
  freezer?: string;
  rack?: string;
  bagId?: string;
  barcode?: string;
  remarks?: string;
}

export async function checkBarcode(
  barcode: string
): Promise<BarcodeCheckResult> {
  try {
    const response = await fetch("/api/check-barcode", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        barcode,
      }),
    });

    return await response.json();
  } catch (error) {
    console.error(error);

    return {
      exists: false,
    };
  }
}