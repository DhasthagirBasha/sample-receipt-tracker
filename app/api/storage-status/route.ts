import { NextResponse } from "next/server";

export async function POST() {
  try {
    const response = await fetch(process.env.GOOGLE_SCRIPT_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "storageStatus",
      }),
    });

    const result = await response.json();

    console.log("Google Response:", result);

    return NextResponse.json(result);

  } catch (error) {

    console.error("Storage Status Error:", error);

    return NextResponse.json({
      currentBag: "BAG-001",
      bagCount: 0,
      totalSamples: 0,
    });
  }
}