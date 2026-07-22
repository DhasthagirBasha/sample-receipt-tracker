export async function getStorageStatus() {
  const res = await fetch("/api/storage-status", {
    method: "POST",
  });

  return res.json();
}