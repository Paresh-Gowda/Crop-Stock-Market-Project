import { formatDate, money, number } from "../utils/market";
import { useWatchlist } from "../utils/watchlist";
import Icon from "./Icon";

export function PriceRange({ crop }) {
  const [min, max, modal] = [crop.minPrice, crop.maxPrice, crop.price].map(
    number,
  );

  const valid = min !== null && max !== null && modal !== null && max >= min;

  const position = valid
    ? max === min
      ? 50
      : Math.max(0, Math.min(100, ((modal - min) / (max - min)) * 100))
    : 0;

  return (
    <div className="price-range">
      <div className="range-labels">
        <span>
          Min <strong>{money(crop.minPrice)}</strong>
        </span>
        <span>
          Max <strong>{money(crop.maxPrice)}</strong>
        </span>
      </div>

      {valid && modal >= min && modal <= max && (
        <div
          className="range-track"
          aria-label="Modal price position in reported range"
          role="img"
        >
          <span className="range-fill" style={{ width: `${position}%` }} />
          <span className="range-marker" style={{ left: `${position}%` }} />
        </div>
      )}
    </div>
  );
}

export default function CropCard({
  crop,
  onClick,
  selected = false,
  index = 0,
}) {
  const { watched, toggle } = useWatchlist();
  const isWatched = watched(crop.id);

  return (
    <article
      className={`crop-card ${selected ? "selected" : ""} ${
        onClick ? "selectable" : ""
      }`}
      style={{ "--delay": `${Math.min(index, 7) * 30}ms` }}
    >
      <div className="crop-card-top">
        <span className="crop-icon">
          <Icon name="crops" size={21} />
        </span>

        <div className="crop-title">
          <h3>{crop.name}</h3>
          <p>{crop.symbol || "Variety not specified"}</p>
        </div>

        <button
          type="button"
          className={`watch-button icon-button ${isWatched ? "watched" : ""}`}
          aria-label={`${isWatched ? "Remove" : "Add"} ${
            crop.name
          } ${crop.market || ""} ${isWatched ? "from" : "to"} watchlist`}
          aria-pressed={isWatched}
          onClick={() => toggle(crop)}
        >
          <Icon name="star" size={20} />
        </button>
      </div>

      <div className="crop-location">
        <Icon name="location" size={15} />
        {[crop.market, crop.state].filter(Boolean).join(", ") ||
          "Market not specified"}
      </div>

      <div className="quote-value">
        <p>Modal price</p>
        <div>
          <strong>{money(crop.price)}</strong>
          <span> / quintal</span>
        </div>
      </div>

      <PriceRange crop={crop} />

      <div className="card-bottom">
        <span>{formatDate(crop.arrivalDate) || "Date unavailable"}</span>

        {onClick && (
          <button
            className={`text-button ${selected ? "is-selected" : ""}`}
            onClick={onClick}
            aria-pressed={selected}
          >
            {selected ? "Selected" : "View trend"}
            <Icon name="arrowRight" size={15} />
          </button>
        )}
      </div>
    </article>
  );
}
