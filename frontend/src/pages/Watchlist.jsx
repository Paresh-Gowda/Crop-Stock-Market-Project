import { Link } from "react-router-dom";

import { useWatchlist } from "../utils/watchlist";
import PageHeader from "../components/PageHeader";
import CropCard from "../components/CropCard";
import Icon from "../components/Icon";

export default function Watchlist() {
  const { items } = useWatchlist();

  return (
    <main className="watchlist-page page" id="main-content" tabIndex={-1}>
      <PageHeader
        title="My watchlist"
        description="Save important commodities and revisit their reported quotes."
      >
        <Link className="button button-primary" to="/crops">
          <Icon name="crops" size={18} />
          Explore crops
          <Icon name="arrowRight" size={16} />
        </Link>
      </PageHeader>

      {items.length === 0 ? (
        <div className="empty-watchlist">
          <span className="feedback-icon">
            <Icon name="star" size={34} />
          </span>

          <h2>No saved crops yet</h2>

          <p>
            Use the star on any quote to save it here. Your watchlist is stored
            in this browser.
          </p>

          <Link className="button button-primary" to="/crops">
            Browse crops
            <Icon name="arrowRight" size={17} />
          </Link>
        </div>
      ) : (
        <section className="section-block watchlist-container">
          <div className="section-heading">
            <div>
              <h2>Saved quotes ({items.length})</h2>
              <p>
                Prices are snapshots from when you saved them, not automatically
                refreshed.
              </p>
            </div>
          </div>

          <div className="crop-grid">
            {items.map((crop, index) => (
              <CropCard crop={crop} index={index} key={crop.id || index} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
