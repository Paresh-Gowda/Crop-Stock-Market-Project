import { useMarketPrices, money, pricedRecords } from "../utils/market";

import Icon from "./Icon";
import { Feedback } from "./Feedback";

export default function MarketMovers() {
  const { data, loading, error, refresh } = useMarketPrices({ limit: 50 });

  const ranked = pricedRecords(data);

  const sections = [
    {
      title: "Highest modal prices",
      icon: "up",
      records: ranked.slice(0, 3),
    },
    {
      title: "Lowest modal prices",
      icon: "down",
      records: ranked.slice().reverse().slice(0, 3),
    },
  ];

  return (
    <section className="market-movers" aria-label="Price extremes">
      {sections.map(({ title, icon, records }) => (
        <div className="movers-box" key={title}>
          <div className="section-heading">
            <div>
              <h2>{title}</h2>
              <p>Among {loading ? "the fetched" : data.length} mandi records</p>
            </div>

            <span className="stat-icon">
              <Icon name={icon} size={21} />
            </span>
          </div>

          {loading ? (
            <div className="skeleton-list">
              {[0, 1, 2].map((id) => (
                <div className="skeleton line" key={id} />
              ))}
            </div>
          ) : error ? (
            <Feedback error title="Prices unavailable" action={refresh} />
          ) : records.length === 0 ? (
            <p className="muted">No numeric modal prices returned.</p>
          ) : (
            records.map((crop, index) => (
              <div className="mover-item" key={index}>
                <span className="row-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="mover-name">
                  <strong>{crop.commodity}</strong>
                  <small>
                    {crop.market}, {crop.state}
                  </small>
                </div>

                <strong className="mover-price">
                  {money(crop.modalPrice)}
                </strong>
              </div>
            ))
          )}
        </div>
      ))}
    </section>
  );
}
