export function parseRupees(price?: string) {
  if (!price) return 0;
  const digits = price.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

export function formatRupees(amount: number) {
  return `Rs ${amount.toLocaleString("en-US")}`;
}

/** "0 Item", "1 Item", "2 Items". */
export function itemCountLabel(count: number) {
  const noun = count === 0 || count === 1 ? "Item" : "Items";
  return `${count} ${noun}`;
}
