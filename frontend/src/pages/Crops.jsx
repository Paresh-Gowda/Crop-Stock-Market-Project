import { useState } from "react";

import CropCard from "../components/CropCard";
import SearchBar from "../components/SearchBar";
import PageHeader, { RefreshButton } from "../components/PageHeader";
import { Feedback, Skeletons } from "../components/Feedback";
import Icon from "../components/Icon";

import { quote, useMarketPrices } from "../utils/market";

const states = [
  "Karnataka",
  "Kerala",
  "Maharashtra",
  "Andhra Pradesh",
  "Tamil Nadu",
  "Telangana",
];

const commodities = [
  "Wheat",
  "Rice",
  "Paddy(Common)",
  "Cotton",
  "Maize",
  "Onion",
  "Potato",
];

export default function Crops() {
  const [search, setSearch] = useState("");
  const [state, setState] = useState("");
  const [commodity, setCommodity] = useState("");
  const [offset, setOffset] = useState(0);

  const limit = 12;

  const { data, loading, error, refresh } = useMarketPrices({
    limit,
    offset,
    state,
    commodity,
  });

  const filtered = data.filter((crop) =>
    [crop.commodity, crop.variety, crop.market, crop.state].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
    ),
  );

  const reset = () => {
    setSearch("");
    setState("");
    setCommodity("");
    setOffset(0);
  };

  const changePage = (next) => {
    setOffset(next);

    document.getElementById("crop-results")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  };

  return (
    <main className="crops-page page" id="main-content" tabIndex={-1}>
      <PageHeader
        title="Explore crops"
        description="Find commodity quotes and compare reported mandi prices across India."
      >
        <RefreshButton onClick={refresh} loading={loading} />
      </PageHeader>

      <section className="filter-panel" aria-label="Crop filters">
        <div className="filter-fields">
          <div className="filter-field search-field">
            <label>Search this page</label>
            <SearchBar
              search={search}
              setSearch={setSearch}
              placeholder="Crop, variety or mandi…"
            />
          </div>

          <div className="filter-field">
            <label htmlFor="state-filter">State</label>

            <select
              id="state-filter"
              value={state}
              onChange={(e) => {
                setState(e.target.value);
                setOffset(0);
              }}
            >
              <option value="">All states</option>

              {states.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="commodity-filter">Commodity</label>

            <select
              id="commodity-filter"
              value={commodity}
              onChange={(e) => {
                setCommodity(e.target.value);
                setOffset(0);
              }}
            >
              <option value="">All commodities</option>

              {commodities.map((item) => (
                <option key={item} value={item}>
                  {item === "Paddy(Common)" ? "Paddy" : item}
                </option>
              ))}
            </select>
          </div>

          {(state || commodity || search) && (
            <button
              className="button button-secondary reset-button"
              onClick={reset}
            >
              Reset filters
            </button>
          )}
        </div>
      </section>

      <div className="section-heading results-heading" id="crop-results">
        <div>
          <h2>Mandi quotes</h2>

          <p aria-live="polite">
            {loading
              ? "Loading…"
              : error
                ? "Data unavailable"
                : `${filtered.length} of ${data.length} records on page ${
                    offset / limit + 1
                  }`}
          </p>
        </div>

        <span className="unit-label">Prices in ₹ / quintal</span>
      </div>

      {loading ? (
        <Skeletons />
      ) : error ? (
        <Feedback
          error
          title="Unable to load crops"
          description={error}
          action={refresh}
        />
      ) : (
        <>
          {filtered.length ? (
            <section className="crop-grid">
              {filtered.map((record, index) => (
                <CropCard
                  key={`${quote(record).id}-${index}`}
                  index={index}
                  crop={quote(record)}
                />
              ))}
            </section>
          ) : (
            <Feedback
              icon="search"
              title="No crops match"
              description="Try another search or change the filters."
              action={reset}
              actionLabel="Clear filters"
            />
          )}

          <div className="pagination">
            <button
              className="button button-secondary"
              onClick={() => changePage(Math.max(0, offset - limit))}
              disabled={offset === 0}
            >
              <Icon name="arrowLeft" size={17} />
              Previous
            </button>

            <span>
              Page <strong>{offset / limit + 1}</strong>
            </span>

            <button
              className="button button-secondary"
              onClick={() => changePage(offset + limit)}
              disabled={data.length < limit}
            >
              Next
              <Icon name="arrowRight" size={17} />
            </button>
          </div>
        </>
      )}
    </main>
  );
}
