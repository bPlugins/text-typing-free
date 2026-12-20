import { Outlet, Link, useLocation } from "react-router-dom";
import { __ } from "@wordpress/i18n";

import Header from "./Header";

const navigation = [
  { name: __("Welcome", "text-typing"), href: "/welcome" },
  { name: __("Demos", "text-typing"), href: "/demos" },
  { name: __("Blocks", "text-typing"), href: "/blocks" },
  { name: __("Pricing", "text-typing"), href: "/pricing" },
  { name: __("Feature Comparison", "text-typing"), href: "/feature-comparison" },
  { name: __("Settings", "text-typing"), href: "/settings" },
];

const Layout = (props) => {
  const location = useLocation();

  return (
    <div className="bPlDashboard">
      <Header {...props}>
        <nav className="bPlDashboardNav">
          {navigation?.map((item, index) => (
            <Link
              key={index}
              to={item.href}
              className={`navLink ${
                location.pathname === item.href ? "active" : ""
              }`}>
              {item.name}
            </Link>
          ))}
        </nav>
      </Header>

      <main className="bPlDashboardMain">
        <Outlet />
      </main>
    </div>
  );
};
export default Layout;
