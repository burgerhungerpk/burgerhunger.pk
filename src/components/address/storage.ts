export type AddressLabel = "Home" | "Office" | "Other";

export type SavedAddress = {
  id: string;
  label: AddressLabel;
  line: string;
  house: string;
  block: string;
  landmark: string;
  lat: number;
  lng: number;
  storeId: string;
  storeName: string;
};

const STORAGE_KEY = "bh-saved-addresses";

type AddressBook = Record<string, SavedAddress[]>;

function readAll(): AddressBook {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as AddressBook;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeAll(book: AddressBook) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(book));
}

export function loadAddresses(phone: string) {
  return readAll()[phone] ?? [];
}

export function saveAddress(phone: string, address: SavedAddress) {
  const book = readAll();
  const list = book[phone] ?? [];
  const index = list.findIndex((item) => item.id === address.id);
  book[phone] =
    index === -1
      ? [address, ...list]
      : list.map((item) => (item.id === address.id ? address : item));
  writeAll(book);
  return book[phone];
}

export function removeAddress(phone: string, id: string) {
  const book = readAll();
  book[phone] = (book[phone] ?? []).filter((item) => item.id !== id);
  writeAll(book);
  return book[phone];
}
