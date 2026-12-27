import { Link } from "react-router-dom";
import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link to="/" className="footer-brand">
          <span className="brand-mark">
            <Icon name="wheat" size={18} />
          </span>

          <strong>Smart Crop Stock Market</strong>
        </Link>

        <p>© Paresh R. All rights reserved.</p>

        <a href="https://data.gov.in/" target="_blank" rel="noreferrer">
          Data source: data.gov.in
          <Icon name="external" size={13} />
        </a>
      </div>
    </footer>
  );
}
