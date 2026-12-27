import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "cropWatchlist";
const WatchlistContext = createContext(null);

function readSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    if (!Array.isArray(saved)) return [];

    return saved
      .filter((item) => item && item.name)
      .map((item) => ({
        ...item,
        id:
          typeof item.id === "number"
            ? `legacy:${item.id}:${item.name}:${item.symbol || ""}`
            : item.id,
      }));
  } catch {
    return [];
  }
}

export function WatchlistProvider({ children }) {
  const [items, setItems] = useState(readSaved);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Browser storage may be unavailable.
    }
  }, [items]);

  const watched = (id) => items.some((item) => item.id === id);

  const remove = (id) =>
    setItems((current) => current.filter((item) => item.id !== id));

  const toggle = (crop) =>
    setItems((current) =>
      current.some((item) => item.id === crop.id)
        ? current.filter((item) => item.id !== crop.id)
        : [
            ...current,
            {
              ...crop,
              savedAt: new Date().toISOString(),
            },
          ],
    );

  return (
    <WatchlistContext.Provider value={{ items, watched, toggle, remove }}>
      {children}
    </WatchlistContext.Provider>
  );
}

export const useWatchlist = () => useContext(WatchlistContext);
