import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import Crops from "./pages/Crops";
import Market from "./pages/Market";
import Watchlist from "./pages/Watchlist";
import { WatchlistProvider } from "./utils/watchlist";

import "./App.css";

function AppLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const labels = {
      "/": "Dashboard",
      "/crops": "Crops",
      "/market": "Market",
      "/watchlist": "Watchlist",
    };

    document.title = `${
      labels[pathname] || "Dashboard"
    } · Smart Crop Stock Market`;
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar />

      <div className="app-content" key={pathname}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/crops" element={<Crops />} />
          <Route path="/market" element={<Market />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <WatchlistProvider>
        <AppLayout />
      </WatchlistProvider>
    </BrowserRouter>
  );
}
