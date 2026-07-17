export interface SampleReceipt {
  receiptDate: string;
  receiver: string;
  freezer: string;
  rack: string;
  bagId: string;
  barcode: string;
  remarks: string;
}

export async function saveToGoogleSheet(data: SampleReceipt) {
  try {
    const response = await fetch("/api/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

  const result = await response.json();

if (!result.success) {
  alert(result.message);
}

return result.success;
  } catch (error) {
    console.error(error);
    return false;
  }
}