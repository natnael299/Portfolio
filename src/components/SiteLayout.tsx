import { Outlet } from "react-router-dom";
import Header from "./Header";

function SiteLayout() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Header />
      <main id="main-content" className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
export default SiteLayout;
