import { useState } from "react";

import PageHeader, { StatCard, RefreshButton } from "../components/PageHeader";

import SearchBar from "../components/SearchBar";
import { Feedback, Skeletons } from "../components/Feedback";
import Icon from "../components/Icon";

import {
  formatDate,
  money,
  number,
  pricedRecords,
  useMarketPrices,
} from "../utils/market";

export default function Market() {
  const { data, loading, error, refresh } = useMarketPrices({
    limit: 50,
  });

  const [sort, setSort] = useState("high");
  const [search, setSearch] = useState("");

  const ranked = pricedRecords(data);

  const average = ranked.length
    ? ranked.reduce((sum, crop) => sum + number(crop.modalPrice), 0) /
      ranked.length
    : null;

  const high = ranked[0];
  const low = ranked[ranked.length - 1];

  const shown = [...data]
    .filter((crop) =>
      [crop.commodity, crop.market, crop.state, crop.variety].some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ),
    )
    .sort((a, b) => {
      if (sort === "name") {
        return String(a.commodity || "").localeCompare(
          String(b.commodity || ""),
        );
      }

      const first = number(a.modalPrice);
      const second = number(b.modalPrice);

      if (first === null) return second === null ? 0 : 1;
      if (second === null) return -1;

      return sort === "high" ? second - first : first - second;
    });

  return (
    <main className="market-page page" id="main-content" tabIndex={-1}>
      <PageHeader
        title="Market overview"
        description="Compare the returned mandi records and their reported modal prices."
      >
        <RefreshButton onClick={refresh} loading={loading} />
      </PageHeader>

      {loading ? (
        <Skeletons count={3} />
      ) : error ? (
        <Feedback
          error
          title="Market overview unavailable"
          description={error}
          action={refresh}
        />
      ) : data.length === 0 ? (
        <Feedback
          title="No market data available"
          description="No records were returned."
          action={refresh}
          actionLabel="Refresh data"
        />
      ) : (
        <>
          <section className="market-stats" aria-label="Price summary">
            <StatCard
              icon="rupee"
              label="Average modal price"
              value={money(average)}
              detail={`Across ${ranked.length} priced records`}
            />

            <StatCard
              icon="up"
              label="Highest modal price"
              value={money(high?.modalPrice)}
              detail={
                high
                  ? `${high.commodity} · ${high.market}`
                  : "No priced records"
              }
            />

            <StatCard
              icon="down"
              label="Lowest modal price"
              value={money(low?.modalPrice)}
              detail={
                low ? `${low.commodity} · ${low.market}` : "No priced records"
              }
            />
          </section>

          <section className="market-summary">
            <div className="section-heading">
              <div>
                <h2>Market price comparison</h2>

                <p>
                  {shown.length} of {data.length} returned records · ₹ / quintal
                </p>
              </div>
            </div>

            <div className="table-controls">
              <SearchBar
                search={search}
                setSearch={setSearch}
                placeholder="Search returned records…"
              />

              <label className="table-sort">
                <span>Sort by</span>

                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="high">Highest price</option>
                  <option value="low">Lowest price</option>
                  <option value="name">Commodity A–Z</option>
                </select>
              </label>
            </div>

            {shown.length ? (
              <div
                className="table-scroll"
                tabIndex="0"
                aria-label="Scrollable market comparison table"
              >
                <table>
                  <thead>
                    <tr>
                      <th>Commodity</th>
                      <th>Market</th>
                      <th>Reported date</th>
                      <th className="numeric">Min price</th>
                      <th className="numeric">Modal price</th>
                      <th className="numeric">Max price</th>
                    </tr>
                  </thead>

                  <tbody>
                    {shown.map((crop, index) => (
                      <tr key={index}>
                        <td>
                          <strong>{crop.commodity}</strong>
                          <small>{crop.variety || "—"}</small>
                        </td>

                        <td>
                          {crop.market}
                          <small>{crop.state}</small>
                        </td>

                        <td>{formatDate(crop.arrivalDate) || "—"}</td>

                        <td className="numeric">{money(crop.minPrice)}</td>

                        <td className="numeric modal-cell">
                          {money(crop.modalPrice)}
                        </td>

                        <td className="numeric">{money(crop.maxPrice)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <Feedback
                icon="search"
                title="No matching records"
                action={() => setSearch("")}
                actionLabel="Clear search"
              />
            )}

            <div className="table-note">
              <Icon name="info" size={16} />
              The summary covers this fetched sample, not all Indian mandis.
              Modal price is the typical price reported by the market.
            </div>
          </section>
        </>
      )}
    </main>
  );
}
