import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { IconArrowLeft } from "./Icons";

const navItems = [
  { to: "/", label: "الرئيسية", end: true },
  { to: "/cars", label: "السيارات", end: false },
  { to: "/my-bookings", label: "حجوزاتي", end: false },
];

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 36 36" fill="none">
        <path
          d="M6 23.5 8.7 16a3.3 3.3 0 0 1 3.1-2.2h12.4a3.3 3.3 0 0 1 3.1 2.2L30 23.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.5 23.5h27V29a1.5 1.5 0 0 1-1.5 1.5h-2.6A1.4 1.4 0 0 1 26 29v-1.7H10V29a1.4 1.4 0 0 1-1.4 1.4H6A1.5 1.5 0 0 1 4.5 29Z"
          fill="currentColor"
        />
        <circle cx="10.5" cy="27" r="1.8" fill="#0b1c2e" />
        <circle cx="25.5" cy="27" r="1.8" fill="#0b1c2e" />
      </svg>
    </span>
  );
}

export function Layout() {
  return (
    <div className="site-shell">
      <ScrollToTop />
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <BrandMark />
            <span className="brand-copy">
              <span className="brand-name">Arabity</span>
              <span className="brand-sub">لتأجير السيارات</span>
            </span>
            <span className="demo-badge">DEMO</span>
          </Link>

          <nav className="main-nav" aria-label="التنقل الرئيسي">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/cars" className="btn btn-primary header-cta">
            احجز الآن
            <IconArrowLeft />
          </Link>
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand brand-footer">
              <BrandMark />
              <span className="brand-copy">
                <span className="brand-name">Arabity</span>
                <span className="brand-sub">لتأجير السيارات</span>
              </span>
            </Link>
            <p>
              تأجير سيارات بسيط وسريع في القاهرة والجيزة والإسكندرية. اختار
              عربيتك، حدّد مواعيدك، واستلمها جاهزة.
            </p>
          </div>

          <div className="footer-links">
            <h3>روابط سريعة</h3>
            <Link to="/">الرئيسية</Link>
            <Link to="/cars">كل السيارات</Link>
            <Link to="/my-bookings">حجوزاتي</Link>
          </div>

          <div className="footer-links">
            <h3>أنواع السيارات</h3>
            <Link to="/cars?type=economy">اقتصادية</Link>
            <Link to="/cars?type=sedan">سيدان</Link>
            <Link to="/cars?type=SUV">SUV</Link>
            <Link to="/cars?type=luxury">فاخرة</Link>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Arabity. جميع الحقوق محفوظة.</span>
          <span>القاهرة · الجيزة · الإسكندرية</span>
        </div>
      </footer>
    </div>
  );
}
