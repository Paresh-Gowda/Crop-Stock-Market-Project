import Icon from "./Icon";

const factors = [
  {
    icon: "rain",
    name: "Rainfall",
    detail: "Growing conditions and harvests",
  },
  {
    icon: "box",
    name: "Supply",
    detail: "Market arrivals and availability",
  },
  {
    icon: "chart",
    name: "Demand",
    detail: "Buying activity and consumption",
  },
  {
    icon: "truck",
    name: "Exports",
    detail: "Trade and distribution",
  },
];

export default function MarketFactors() {
  return (
    <section className="market-factors">
      <div className="section-heading">
        <div>
          <h2>What affects crop prices?</h2>
          <p>Key market factors · reference only, not live indicators</p>
        </div>
      </div>

      <div className="factors-list">
        {factors.map((factor) => (
          <div className="factor-item" key={factor.name}>
            <span className="stat-icon">
              <Icon name={factor.icon} size={21} />
            </span>

            <div>
              <h3>{factor.name}</h3>
              <p>{factor.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
