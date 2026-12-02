import { Link, useParams, useSearchParams } from "react-router-dom";
import { BookingWidget } from "../components/BookingWidget";
import { CarCard } from "../components/CarCard";
import { CarIllustration } from "../components/CarIllustration";
import {
  IconAwd,
  IconArrowLeft,
  IconBluetooth,
  IconCalendar,
  IconCamera,
  IconCar,
  IconCheckCircle,
  IconCruise,
  IconFuel,
  IconGauge,
  IconGear,
  IconLeaf,
  IconLight,
  IconMapPin,
  IconParkingSensor,
  IconPercent,
  IconPhoneConnect,
  IconScreen,
  IconSeat,
  IconShield,
  IconSnowflake,
  IconSound,
  IconSparkle,
  IconStar,
  IconSteering,
  IconSunroof,
  IconUsb,
  IconUsers,
  IconWallet,
} from "../components/Icons";
import {
  carTypeLabels,
  cars,
  cityLabels,
  fuelLabels,
  getCarById,
  transmissionLabels,
} from "../data/cars";
import { formatEGP, formatRating } from "../lib/format";

function getFeatureIcon(feature: string) {
  if (/carplay/i.test(feature)) return IconPhoneConnect;
  if (feature.includes("بلوتوث")) return IconBluetooth;
  if (feature.includes("كاميرا")) return IconCamera;
  if (feature.includes("شاشة")) return IconScreen;
  if (feature.includes("مكيف") || feature.includes("تكييف")) return IconSnowflake;
  if (feature.includes("حساسات")) return IconParkingSensor;
  if (feature.includes("مثبت")) return IconCruise;
  if (feature.includes("USB")) return IconUsb;
  if (feature.includes("مقاعد")) return IconSeat;
  if (feature.includes("سقف")) return IconSunroof;
  if (feature.includes("عجلة")) return IconSteering;
  if (feature.includes("اقتصادية")) return IconLeaf;
  if (feature.includes("دفع رباعي")) return IconAwd;
  if (feature.includes("صوتي")) return IconSound;
  if (feature.includes("إضاءة")) return IconLight;
  return IconSparkle;
}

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
  const dateSuffix =
    pickupDate && returnDate
      ? `?pickup=${encodeURIComponent(pickupDate)}&return=${encodeURIComponent(returnDate)}`
      : "";

  const specs = [
    { label: "السنة", value: String(car.year), icon: IconCalendar },
    { label: "المقاعد", value: `${car.seats} مقاعد`, icon: IconUsers },
    {
      label: "ناقل الحركة",
      value: transmissionLabels[car.transmission],
      icon: IconGear,
    },
    { label: "الوقود", value: fuelLabels[car.fuel], icon: IconFuel },
    { label: "مدينة الاستلام", value: cityLabels[car.city], icon: IconMapPin },
    { label: "نوع السيارة", value: carTypeLabels[car.type], icon: IconCar },
  ];

  const terms = [
    {
      icon: IconPercent,
      title: "خصم 10% للأسبوع",
      text: "لمدة 7 أيام أو أكثر، بيتطبق الخصم على الإجمالي الفرعي تلقائيًا.",
    },
    {
      icon: IconFuel,
      title: "سياسة الوقود",
      text: "الاستلام والاسترجاع بنفس مستوى الوقود، من غير رسوم إضافية.",
    },
    {
      icon: IconGauge,
      title: "المسافة المقطوعة",
      text: "200 كم لكل يوم إيجار، وأي زيادة بتتحسب وقت الاسترجاع.",
    },
    {
      icon: IconShield,
      title: "التأمين",
      text: "التأمين الأساسي مشمول في السعر، والتفاصيل النهائية في العقد.",
    },
  ];

  const similarCars = cars
    .filter((item) => item.type === car.type && item.id !== car.id)
    .slice(0, 3);

  return (
    <section className="section detail-section car-detail-section">
      <div className="container">
        <nav className="breadcrumbs" aria-label="مسار التنقل">
          <Link to="/">الرئيسية</Link>
          <span aria-hidden="true">/</span>
          <Link to="/cars">السيارات</Link>
          <span aria-hidden="true">/</span>
          <span>{car.name}</span>
        </nav>

        <div className="car-detail-layout">
          <div className="car-detail-content">
            <header className="car-head">
              <div className="car-head-top">
                <span className="section-eyebrow">
                  {car.brand} · {car.year}
                </span>
                <span className="availability-pill">
                  <IconCheckCircle />
                  جاهزة للاستلام
                </span>
              </div>

              <div className="car-head-main">
                <div className="car-head-copy">
                  <h1>{car.name}</h1>
                  <div className="detail-meta">
                    <span className="rating-pill">
                      <IconStar />
                      {formatRating(car.rating)}
                    </span>
                    <span className="meta-item">
                      <IconCalendar />
                      {car.year}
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

                <div className="car-head-price">
                  <span className="car-head-price-label">سعر الإيجار</span>
                  <strong>{formatEGP(car.pricePerDay)}</strong>
                  <span className="car-head-price-period">لليوم الواحد</span>
                </div>
              </div>
            </header>

            <div className="detail-visual car-hero-visual">
              <span className="detail-visual-label">
                <IconCheckCircle />
                متاحة للحجز
              </span>
              <CarIllustration type={car.type} seed={car.id} />
            </div>

            <section className="detail-block car-about">
              <div className="block-head">
                <h2>عن السيارة</h2>
                <span className="block-note">نظرة سريعة</span>
              </div>
              <p className="about-text">
                {car.name} موديل {car.year} من فئة{" "}
                {carTypeLabels[car.type]}، بتوفر {car.seats} مقاعد وناقل حركة{" "}
                {transmissionLabels[car.transmission]}، ومتاحة للاستلام من{" "}
                {cityLabels[car.city]}. اختيار مريح لرحلات المدينة والمشاوير
                اليومية، وبتقييم {formatRating(car.rating)} من 5.
              </p>
              <div className="about-highlights">
                <span>
                  <IconUsers />
                  {car.seats} مقاعد
                </span>
                <span>
                  <IconGear />
                  {transmissionLabels[car.transmission]}
                </span>
                <span>
                  <IconFuel />
                  {fuelLabels[car.fuel]}
                </span>
                <span>
                  <IconWallet />
                  {formatEGP(car.pricePerDay)} / يوم
                </span>
              </div>
            </section>

            <section className="detail-block">
              <div className="block-head">
                <h2>مواصفات السيارة</h2>
                <span className="block-note">{carTypeLabels[car.type]}</span>
              </div>
              <div className="car-specs-grid">
                {specs.map((spec) => {
                  const SpecIcon = spec.icon;
                  return (
                    <div key={spec.label} className="car-spec-card">
                      <span className="car-spec-icon">
                        <SpecIcon />
                      </span>
                      <span className="car-spec-label">{spec.label}</span>
                      <strong>{spec.value}</strong>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="detail-block">
              <div className="block-head">
                <h2>المميزات</h2>
                <span className="block-note">
                  {car.features.length} مميزات
                </span>
              </div>
              <ul className="features-grid">
                {car.features.map((feature) => {
                  const FeatureIcon = getFeatureIcon(feature);
                  return (
                    <li key={feature} className="feature-card">
                      <span className="feature-icon">
                        <FeatureIcon />
                      </span>
                      <span className="feature-name">{feature}</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="detail-block pricing-block">
              <div className="block-head">
                <h2>الأسعار وشروط الإيجار</h2>
                <span className="block-note">بيانات تجريبية</span>
              </div>

              <div className="pricing-layout">
                <div className="pricing-highlight">
                  <span className="pricing-highlight-label">
                    سعر الإيجار اليومي
                  </span>
                  <strong>{formatEGP(car.pricePerDay)}</strong>
                  <span className="pricing-highlight-note">
                    خصم 10% تلقائي عند الإيجار لمدة 7 أيام أو أكثر.
                  </span>
                </div>

                <ul className="terms-list">
                  {terms.map((term) => {
                    const TermIcon = term.icon;
                    return (
                      <li key={term.title}>
                        <span className="term-icon">
                          <TermIcon />
                        </span>
                        <div>
                          <strong>{term.title}</strong>
                          <span>{term.text}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          </div>

          <BookingWidget
            key={car.id}
            car={car}
            initialPickup={pickupDate}
            initialReturn={returnDate}
          />

          {similarCars.length > 0 && (
            <section className="car-detail-similar">
              <div className="block-head">
                <div>
                  <span className="section-eyebrow">اختيارات قريبة</span>
                  <h2>سيارات مشابهة</h2>
                </div>
                <span className="block-note">
                  نفس الفئة: {carTypeLabels[car.type]}
                </span>
              </div>
              <div className="cars-grid similar-cars-grid">
                {similarCars.map((item) => (
                  <CarCard
                    key={item.id}
                    car={item}
                    to={`/cars/${item.id}${dateSuffix}`}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}
