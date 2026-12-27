import { useEffect, useState } from "react";

const API_URL = (process.env.REACT_APP_API_URL || "").replace(/\/$/, "");

export function quoteId(record) {
  return [
    record.state,
    record.district,
    record.market,
    record.commodity,
    record.variety,
    record.grade,
  ]
    .map((value) =>
      String(value ?? "")
        .trim()
        .toLowerCase(),
    )
    .join("|");
}

export function quote(record) {
  return {
    id: quoteId(record),
    name: record.commodity || "Unknown commodity",
    symbol: record.variety,
    market: record.market,
    district: record.district,
    state: record.state,
    grade: record.grade,
    arrivalDate: record.arrivalDate,
    price: record.modalPrice,
    minPrice: record.minPrice,
    maxPrice: record.maxPrice,
  };
}

export function number(value) {
  if (value === "" || value == null) return null;

  const parsed = Number(String(value).replace(/,/g, ""));

  return Number.isFinite(parsed) ? parsed : null;
}

const currency = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 2,
});

export function money(value) {
  const parsed = number(value);
  return parsed === null ? "—" : "₹" + currency.format(parsed);
}

export function formatDate(value) {
  if (!value) return "";

  const parts = String(value).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);

  const date = parts
    ? new Date(+parts[3], +parts[2] - 1, +parts[1])
    : new Date(value);

  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
}

export function pricedRecords(records) {
  return records
    .filter((record) => number(record.modalPrice) !== null)
    .sort((a, b) => number(b.modalPrice) - number(a.modalPrice));
}

export async function fetchMarket(endpoint, params, signal) {
  const response = await fetch(`${API_URL}/api/${endpoint}?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("Could not retrieve mandi data.");
  }

  return response.json();
}

export function useMarketPrices({
  limit = 12,
  offset = 0,
  state = "",
  commodity = "",
} = {}) {
  const [request, setRequest] = useState(0);

  const [result, setResult] = useState({
    key: "",
    data: [],
    loading: true,
    error: "",
  });

  const params = new URLSearchParams({ limit, offset });

  if (state) params.set("state", state);
  if (commodity) params.set("commodity", commodity);

  const query = params.toString();
  const key = query + ":" + request;

  useEffect(() => {
    const controller = new AbortController();

    setResult({
      key,
      data: [],
      loading: true,
      error: "",
    });

    fetchMarket("market-prices", query, controller.signal)
      .then((response) => {
        if (!controller.signal.aborted) {
          setResult({
            key,
            data: Array.isArray(response.data) ? response.data : [],
            loading: false,
            error: "",
          });
        }
      })
      .catch((error) => {
        if (error.name !== "AbortError" && !controller.signal.aborted) {
          setResult({
            key,
            data: [],
            loading: false,
            error: "Unable to load mandi prices. Please try again.",
          });
        }
      });

    return () => controller.abort();
  }, [query, key]);

  return {
    ...(result.key === key
      ? result
      : {
          data: [],
          loading: true,
          error: "",
        }),

    refresh: () => setRequest((previous) => previous + 1),
  };
}
