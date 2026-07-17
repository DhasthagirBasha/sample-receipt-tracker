export function getNextBagId(currentBag: string): string {
  const number = parseInt(currentBag.replace("BAG-", ""), 10);
  const next = number + 1;
  return `BAG-${String(next).padStart(3, "0")}`;
}