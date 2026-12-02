import { Link, useParams, useSearchParams } from "react-router-dom";
import { BookingWidget } from "../components/BookingWidget";
import { CarIllustration } from "../components/CarIllustration";
import {
  IconArrowLeft,
  IconCalendar,
  IconCar,
  IconCheck,
  IconFuel,
  IconGear,
  IconMapPin,
  IconStar,
  IconUsers,
  IconWallet,
} from "../components/Icons";
import {
  carTypeLabels,
  cityLabels,
  fuelLabels,
  getCarById,
  transmissionLabels,
} from "../data/cars";
import { formatEGP, formatRating } from "../lib/format";

export function CarDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const car = getCarById(id);

  if (!car) {
    return (
      <section className="section">
        <div className="container empty-state">
          <span className="empty-icon">
            <IconCar />
          </span>
          <h1>السيارة غير موجودة</h1>
          <p>يمكن الرابط قديم أو السيارة مش متاحة حاليًا.</p>
          <Link to="/cars" className="btn btn-primary">
            العودة لكل السيارات
            <IconArrowLeft />
          </Link>
        </div>
      </section>
    );
  }

  const pickupDate = searchParams.get("pickup") ?? undefined;
  const returnDate = searchParams.get("return") ?? undefined;

  const specs = [
    { label: "السنة", value: String(car.year), icon: IconCalendar },
    {
      label: "المقاعد",
      value: `${car.seats} مقاعد`,
      icon: IconUsers,
    },
    {
      label: "ناقل الحركة",
      value: transmissionLabels[car.transmission],
      icon: IconGear,
    },
    { label: "الوقود", value: fuelLabels[car.fuel], icon: IconFuel },
    { label: "مدينة الاستلام", value: cityLabels[car.city], icon: IconMapPin },
    { label: "سعر اليوم", value: formatEGP(car.pricePerDay), icon: IconWallet },
  ];

  return (
    <section className="section detail-section">
      <div className="container">
        <nav className="breadcrumbs" aria-label="مسار التنقل">
          <Link to="/">الرئيسية</Link>
          <span aria-hidden="true">/</span>
          <Link to="/cars">السيارات</Link>
          <span aria-hidden="true">/</span>
          <span>{car.name}</span>
        </nav>

        <div className="detail-layout">
          <div className="detail-main">
            <div className="detail-title">
              <span className="section-eyebrow">
                {car.brand} · {car.year}
              </span>
              <h1>{car.name}</h1>
              <div className="detail-meta">
                <span className="rating-pill">
                  <IconStar />
                  {formatRating(car.rating)}
                </span>
                <span className="meta-item">
                  <IconMapPin />
                  {cityLabels[car.city]}
                </span>
                <span
                  className={`type-badge type-${car.type.toLowerCase()}`}
                >
                  {carTypeLabels[car.type]}
                </span>
              </div>
            </div>

            <div className="detail-visual">
              <span className="detail-visual-label">
                <IconCheck />
                جاهزة للاستلام
              </span>
              <CarIllustration type={car.type} seed={car.id} />
            </div>

            <div className="detail-block">
              <h2>مواصفات السيارة</h2>
              <div className="specs-grid">
                {specs.map((spec) => {
                  const SpecIcon = spec.icon;
                  return (
                    <div key={spec.label} className="spec-card">
                      <span className="spec-icon">
                        <SpecIcon />
                      </span>
                      <span className="spec-label">{spec.label}</span>
                      <strong>{spec.value}</strong>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="detail-block">
              <h2>المميزات</h2>
              <ul className="features-list">
                {car.features.map((feature) => (
                  <li key={feature}>
                    <span className="feature-check">
                      <IconCheck />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <BookingWidget
            key={car.id}
            car={car}
            initialPickup={pickupDate}
            initialReturn={returnDate}
          />
        </div>
      </div>
    </section>
  );
}
