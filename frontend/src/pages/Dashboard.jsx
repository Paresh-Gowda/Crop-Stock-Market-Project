import { useState } from "react";
import { Link } from "react-router-dom";

import CropCard from "../components/CropCard";
import PriceChart from "../components/PriceChart";
import MarketMovers from "../components/MarketMovers";
import MarketFactors from "../components/MarketFactors";
import PageHeader, { RefreshButton } from "../components/PageHeader";
import { Feedback, Skeletons } from "../components/Feedback";
import Icon from "../components/Icon";

import {
  money,
  number,
  quote,
  pricedRecords,
  useMarketPrices,
} from "../utils/market";

export default function Dashboard() {
  const { data, loading, error, refresh } = useMarketPrices({
    limit: 12,
  });

  const [selectedId, setSelectedId] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const crops = data.map(quote);

  const quoteKey = (crop) =>
    [crop.id, crop.arrivalDate, crop.price, crop.minPrice, crop.maxPrice].join(
      "|",
    );

  const selected =
    crops.find((crop) => quoteKey(crop) === selectedId) || crops[0];

  const priced = pricedRecords(data);

  const average = priced.length
    ? priced.reduce((sum, item) => sum + number(item.modalPrice), 0) /
      priced.length
    : null;

  const states = new Set(data.map((crop) => crop.state).filter(Boolean)).size;

  const chooseCrop = (crop) => {
    setSelectedId(quoteKey(crop));

    document.getElementById("price-trend")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  };

  return (
    <main className="dashboard page" id="main-content" tabIndex={-1}>
      <PageHeader
        title="Market dashboard"
        description="Explore government mandi prices and track agricultural commodities."
      >
        {!loading && !error && data.length > 0 && (
          <span className="market-status">
            <span className="status-dot" />
            Mandi records loaded
          </span>
        )}

        <RefreshButton loading={loading} onClick={refresh} />
      </PageHeader>

      <section className="dashboard-intro">
        <div className="intro-copy">
          <span className="intro-source">
            <Icon name="location" size={15} />
            India · Agricultural markets
          </span>

          <h2>
            Compare crop prices
            <br />
            across mandis.
          </h2>

          <p>
            Find commodity quotes, filter by state and save the crops you want
            to track.
          </p>

          <Link className="button intro-button" to="/crops">
            Explore crops
            <Icon name="arrowRight" size={17} />
          </Link>
        </div>

        <div className="intro-stats" aria-label="Current sample overview">
          <div>
            <span>Average modal price</span>
            <strong>{loading || error ? "—" : money(average)}</strong>
            <small>Per quintal · returned quotes</small>
          </div>

          <div className="intro-mini-stats">
            <div>
              <strong>{loading || error ? "—" : data.length}</strong>
              <span>Mandi records</span>
            </div>

            <div>
              <strong>{loading || error ? "—" : states}</strong>
              <span>States represented</span>
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <section className="section-block">
          <div className="section-heading">
            <h2>Reported mandi prices</h2>
          </div>
          <Skeletons />
        </section>
      ) : error ? (
        <Feedback
          error
          title="Market data unavailable"
          description={error}
          action={refresh}
        />
      ) : data.length === 0 ? (
        <Feedback
          title="No mandi records returned"
          description="The source did not return any market prices. Try refreshing."
          action={refresh}
          actionLabel="Refresh data"
        />
      ) : (
        <>
          {selected && <PriceChart key={quoteKey(selected)} crop={selected} />}

          <section className="section-block">
            <div className="section-heading">
              <div>
                <h2>Reported mandi prices</h2>
                <p>Select a quote to explore its reported price history.</p>
              </div>

              <Link to="/crops" className="text-button">
                All crops
                <Icon name="arrowRight" size={17} />
              </Link>
            </div>

            <div className="crop-grid">
              {(showAll ? crops : crops.slice(0, 6)).map((crop, index) => (
                <CropCard
                  key={`${crop.id}-${index}`}
                  crop={crop}
                  selected={selected && quoteKey(crop) === quoteKey(selected)}
                  index={index}
                  onClick={() => chooseCrop(crop)}
                />
              ))}
            </div>

            {crops.length > 6 && (
              <div className="show-more">
                <button
                  className="button button-secondary"
                  onClick={() => setShowAll((v) => !v)}
                >
                  {showAll
                    ? "Show fewer quotes"
                    : `Show all ${crops.length} quotes`}

                  <span className={showAll ? "chevron reverse" : "chevron"}>
                    ⌄
                  </span>
                </button>
              </div>
            )}
          </section>
        </>
      )}

      <MarketMovers />
      <MarketFactors />
    </main>
  );
}
