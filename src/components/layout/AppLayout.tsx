import { Compass, Home, Map, MapPin, UserRound } from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import BrandMark from "../ui/BrandMark";

const navigation = [
  { to: "/", label: "首页", icon: Home },
  { to: "/guide", label: "导览", icon: Map },
  { to: "/discover", label: "发现", icon: Compass },
  { to: "/profile", label: "我的", icon: UserRound },
];
export default function AppLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        跳转到主要内容
      </a>
      <header className="topbar">
        <Link to="/" className="brand" aria-label="MallJoy 悦逛首页">
          <BrandMark />
          <span>
            <strong>
              MallJoy <b>悦逛</b>
            </strong>
            <span className="brand-byline">by Venuvia 悦境科技</span>
            <small>Less searching. More discovering.</small>
          </span>
        </Link>
        <span className="header-edition">YOUR MALL EXPLORATION COMPANION</span>
      </header>
      <Link className="location" to="/guide">
        <span className="location-pin">
          <MapPin size={17} />
        </span>
        <span>
          上海 · 陆家嘴 · <strong>正大广场</strong>
        </span>
        <span className="location-caption">探索目的地</span>
      </Link>
      <main id="main-content">
        <Outlet />
      </main>
      <footer className="site-footer">
        少些找路，多些发现<span>Crafted by Venuvia 悦境科技</span>
      </footer>
      <nav className="bottom-nav" aria-label="主导航">
        {navigation.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <Icon size={21} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
