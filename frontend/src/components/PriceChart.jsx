import { useEffect, useState } from "react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { fetchMarket, money, number, formatDate } from "../utils/market";

import { Feedback } from "./Feedback";
import Icon from "./Icon";
import { PriceRange } from "./CropCard";
import { useWatchlist } from "../utils/watchlist";

export default function PriceChart({ crop }) {
  const [request, setRequest] = useState(0);

  const [result, setResult] = useState({
    key: "",
    history: [],
    loading: true,
    error: false,
  });

  const { watched, toggle } = useWatchlist();

  const params = new URLSearchParams({
    commodity: crop.name,
    limit: 30,
  });

  if (crop.market) params.set("market", crop.market);
  if (crop.state) params.set("state", crop.state);

  const query = params.toString();
  const key = query + ":" + request;

  const { history, loading, error } =
    result.key === key ? result : { history: [], loading: true, error: false };

  useEffect(() => {
    const controller = new AbortController();

    setResult({
      key,
      history: [],
      loading: true,
      error: false,
    });

    fetchMarket("market-history", query, controller.signal)
      .then((response) => {
        if (controller.signal.aborted) return;

        const values = (Array.isArray(response.history) ? response.history : [])
          .map((item) => ({
            date: item.date,
            price: number(item.price),
          }))
          .filter((item) => item.price !== null && item.date);

        const grouped = new Map();

        values.forEach(({ date, price }) => {
          const previous = grouped.get(date) || {
            total: 0,
            count: 0,
          };

          grouped.set(date, {
            total: previous.total + price,
            count: previous.count + 1,
          });
        });

        const points = [...grouped].map(([date, { total, count }]) => ({
          date,
          price: total / count,
        }));

        setResult({
          key,
          history: points,
          loading: false,
          error: false,
        });
      })
      .catch((err) => {
        if (err.name !== "AbortError" && !controller.signal.aborted) {
          setResult({
            key,
            history: [],
            loading: false,
            error: true,
          });
        }
      });

    return () => controller.abort();
  }, [query, key]);

  return (
    <section
      className="chart-section"
      id="price-trend"
      aria-label="Commodity price trend"
    >
      <div className="chart-main">
        <div className="section-heading chart-header">
          <div>
            <h2>{crop.name} price trend</h2>
            <p>
              {[crop.market, crop.state].filter(Boolean).join(", ") ||
                "All markets"}{" "}
              · Mean modal price by date
            </p>
          </div>

          <span className="chart-legend">
            <i /> Modal price
          </span>
        </div>

        <div className="chart-container">
          {loading ? (
            <div className="chart-skeleton" aria-busy="true">
              <div className="skeleton chart-placeholder" />
              <p>Loading price history…</p>
            </div>
          ) : error ? (
            <Feedback
              error
              title="History unavailable"
              description="The price history could not be loaded."
              action={() => setRequest((v) => v + 1)}
            />
          ) : history.length === 0 ? (
            <Feedback
              icon="chart"
              title="No price history yet"
              description="No dated records were returned for this commodity and market."
            />
          ) : (
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart
                data={history}
                margin={{
                  top: 12,
                  right: 10,
                  left: 3,
                  bottom: 4,
                }}
              >
                <defs>
                  <linearGradient id="market-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2f6b3f" stopOpacity={0.2} />
                    <stop
                      offset="100%"
                      stopColor="#2f6b3f"
                      stopOpacity={0.015}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  vertical={false}
                  stroke="#e5e7eb"
                  strokeDasharray="4 4"
                />

                <XAxis
                  dataKey="date"
                  tickFormatter={formatDate}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  minTickGap={28}
                  dy={9}
                />

                <YAxis
                  width={70}
                  tickFormatter={money}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  domain={["auto", "auto"]}
                />

                <Tooltip
                  labelFormatter={formatDate}
                  formatter={(value) => [money(value), "Mean modal price"]}
                  contentStyle={{
                    borderRadius: 10,
                    borderColor: "#e5e7eb",
                    boxShadow: "0 6px 20px rgba(31,41,55,.08)",
                  }}
                />

                <Area
                  type="linear"
                  dataKey="price"
                  stroke="#2f6b3f"
                  strokeWidth={2.5}
                  fill="url(#market-area)"
                  dot={history.length === 1 ? { r: 5, fill: "#2f6b3f" } : false}
                  activeDot={{
                    r: 5,
                    stroke: "#ffffff",
                    strokeWidth: 2,
                  }}
                  animationDuration={650}
                  isAnimationActive={
                    !window.matchMedia("(prefers-reduced-motion: reduce)")
                      .matches
                  }
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        <p className="chart-footnote">
          <Icon name="info" size={14} />
          {history.length === 1
            ? "Only one reporting date is available; a trend cannot be established."
            : "History uses up to 30 returned records; varieties may differ from the selected quote."}
        </p>
      </div>

      <aside className="quote-panel">
        <span className="small-label">Selected quote</span>

        <div className="selected-crop">
          <span className="crop-icon">
            <Icon name="crops" size={23} />
          </span>
          <div>
            <h3>{crop.name}</h3>
            <p>{crop.symbol || "Unspecified variety"}</p>
          </div>
        </div>

        <div className="quote-value">
          <p>Modal price</p>
          <div>
            <strong>{money(crop.price)}</strong>
            <span> / quintal</span>
          </div>
        </div>

        <PriceRange crop={crop} />

        <dl className="quote-details">
          <div>
            <dt>Market</dt>
            <dd>{crop.market || "—"}</dd>
          </div>

          <div>
            <dt>State</dt>
            <dd>{crop.state || "—"}</dd>
          </div>

          <div>
            <dt>Reported</dt>
            <dd>{formatDate(crop.arrivalDate) || "—"}</dd>
          </div>
        </dl>

        <button
          className={`button ${
            watched(crop.id)
              ? "button-secondary saved-button"
              : "button-primary"
          }`}
          aria-pressed={watched(crop.id)}
          onClick={() => toggle(crop)}
        >
          <Icon name="star" size={17} />

          {watched(crop.id) ? "Saved to watchlist" : "Add to watchlist"}
        </button>
      </aside>
    </section>
  );
}
