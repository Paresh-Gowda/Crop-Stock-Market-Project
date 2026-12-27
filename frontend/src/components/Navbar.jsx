import { NavLink, Link } from "react-router-dom";
import { useWatchlist } from "../utils/watchlist";
import Icon from "./Icon";

const links = [
  { to: "/", label: "Dashboard", icon: "dashboard" },
  { to: "/crops", label: "Crops", icon: "crops" },
  { to: "/market", label: "Market", icon: "chart" },
  { to: "/watchlist", label: "Watchlist", icon: "star" },
];

export default function Navbar() {
  const { items } = useWatchlist();

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link
          to="/"
          className="brand"
          aria-label="Smart Crop Stock Market home"
        >
          <span className="brand-mark">
            <Icon name="wheat" size={24} />
          </span>

          <span className="brand-name">
            Smart Crop<span> Stock Market</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon name={icon} size={18} />
              <span>{label}</span>

              {to === "/watchlist" && items.length > 0 && (
                <span className="nav-count">{items.length}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <a
          className="source-link"
          href="https://data.gov.in/"
          target="_blank"
          rel="noreferrer"
        >
          <span className="source-dot" />
          <span>Government data</span>
          <Icon name="external" size={13} />
        </a>
      </div>
    </header>
  );
}
