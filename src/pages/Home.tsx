import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CarCard } from "../components/CarCard";
import { CarIllustration } from "../components/CarIllustration";
import {
  IconArrowLeft,
  IconCalendar,
  IconCar,
  IconCheck,
  IconKey,
  IconMapPin,
  IconRoute,
  IconSearch,
  IconShield,
  IconSparkle,
  IconStar,
  IconWallet,
} from "../components/Icons";
import {
  carTypeLabels,
  carTypes,
  cars,
  cities,
  cityLabels,
  featuredCars,
  type CarType,
  type City,
} from "../data/cars";
import {
  addDaysISO,
  daysBetween,
  isValidISODate,
  todayISO,
} from "../lib/dates";
import { formatEGP, formatNumber, formatRating } from "../lib/format";

const typeDetails: Record<
  CarType,
  { description: string; icon: typeof IconCar }
> = {
  economy: { description: "اختيار عملي وموفّر للتنقل اليومي", icon: IconWallet },
  sedan: { description: "راحة ومساحة لرحلات المدينة", icon: IconCar },
  SUV: { description: "مساحة وثبات لرحلات العائلة", icon: IconRoute },
  luxury: { description: "تجربة قيادة مميزة بكل تفاصيلها", icon: IconSparkle },
};

const steps = [
  {
    icon: IconSearch,
    title: "اختار سيارتك",
    text: "قارن بين الموديلات والأسعار واختار العربية المناسبة ليك.",
  },
  {
    icon: IconCalendar,
    title: "حدّد المواعيد",
    text: "اختار تاريخ الاستلام والعودة، والمدة هتتحسب تلقائيًا.",
  },
  {
    icon: IconKey,
    title: "أكّد واستلم",
    text: "سجّل اسمك ورقم موبايلك، وخلي عربيتك جاهزة في الموعد.",
  },
];

export function Home() {
  const navigate = useNavigate();
  const today = todayISO();
  const [city, setCity] = useState<City | "">("");
  const [pickupDate, setPickupDate] = useState(addDaysISO(today, 1));
  const [returnDate, setReturnDate] = useState(addDaysISO(today, 4));
  const [carType, setCarType] = useState<CarType | "">("");
  const [searchError, setSearchError] = useState<string | null>(null);

  const averageRating =
    cars.reduce((sum, car) => sum + car.rating, 0) / cars.length;

  function handlePickupChange(value: string) {
    setPickupDate(value);
    if (value && daysBetween(value, returnDate) <= 0) {
      setReturnDate(addDaysISO(value, 3));
    }
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !isValidISODate(pickupDate) ||
      !isValidISODate(returnDate) ||
      daysBetween(pickupDate, returnDate) <= 0
    ) {
      setSearchError("تاريخ العودة يجب أن يكون بعد تاريخ الاستلام.");
      return;
    }

    setSearchError(null);
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (carType) params.set("type", carType);
    params.set("pickup", pickupDate);
    params.set("return", returnDate);
    navigate(`/cars?${params.toString()}`);
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow-pill">
              <IconShield />
              تأجير موثوق في مصر
            </span>
            <h1>أجر عربيتك في دقايق</h1>
            <p className="hero-lead">
              اختار من موديلات اقتصادية وسيدان و SUV وفاخرة، حدّد مواعيدك،
              واستلم عربيتك جاهزة في القاهرة أو الجيزة أو الإسكندرية.
            </p>
            <ul className="hero-points">
              <li>
                <IconCheck />
                أسعار واضحة بدون مفاجآت
              </li>
              <li>
                <IconCheck />
                حجز سريع في خطوات بسيطة
              </li>
              <li>
                <IconCheck />
                خصم 10% للإيجار الأسبوعي
              </li>
            </ul>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-card">
              <span className="hero-live">
                <span className="live-dot" />
                متاح للحجز الآن
              </span>
              <CarIllustration type="SUV" seed="arabity-hero" />
            </div>
            <div className="hero-chip hero-chip-rating">
              <span className="chip-icon">
                <IconStar />
              </span>
              <div>
                <strong>{formatRating(averageRating)}</strong>
                <span>متوسط تقييم العملاء</span>
              </div>
            </div>
            <div className="hero-chip hero-chip-price">
              <div>
                <span>تبدأ من</span>
                <strong>{formatEGP(1100)}</strong>
              </div>
              <span className="chip-period">/ يوم</span>
            </div>
          </div>
        </div>

        <div className="container">
          <form className="search-card" onSubmit={handleSearch} noValidate>
            <label className="field">
              <span>المدينة</span>
              <span className="input-with-icon">
                <IconMapPin />
                <select
                  value={city}
                  onChange={(event) =>
                    setCity(event.target.value as City | "")
                  }
                >
                  <option value="">كل المدن</option>
                  {cities.map((item) => (
                    <option key={item} value={item}>
                      {cityLabels[item]}
                    </option>
                  ))}
                </select>
              </span>
            </label>

            <label className="field">
              <span>تاريخ الاستلام</span>
              <span className="input-with-icon">
                <IconCalendar />
                <input
                  type="date"
                  value={pickupDate}
                  min={today}
                  onChange={(event) => handlePickupChange(event.target.value)}
                  required
                />
              </span>
            </label>

            <label className="field">
              <span>تاريخ العودة</span>
              <span className="input-with-icon">
                <IconCalendar />
                <input
                  type="date"
                  value={returnDate}
                  min={pickupDate || today}
                  onChange={(event) => setReturnDate(event.target.value)}
                  required
                />
              </span>
            </label>

            <label className="field">
              <span>نوع السيارة</span>
              <span className="input-with-icon">
                <IconCar />
                <select
                  value={carType}
                  onChange={(event) =>
                    setCarType(event.target.value as CarType | "")
                  }
                >
                  <option value="">كل الأنواع</option>
                  {carTypes.map((item) => (
                    <option key={item} value={item}>
                      {carTypeLabels[item]}
                    </option>
                  ))}
                </select>
              </span>
            </label>

            <button type="submit" className="btn btn-primary search-submit">
              <IconSearch />
              ابحث عن سيارة
            </button>

            {searchError && (
              <p className="search-error" role="alert">
                {searchError}
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">الأكثر طلبًا</span>
              <h2>سيارات مميزة للإيجار</h2>
            </div>
            <Link to="/cars" className="text-link">
              عرض كل السيارات
              <IconArrowLeft />
            </Link>
          </div>

          <div className="cars-grid featured-grid">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">اختار اللي يناسبك</span>
              <h2>تصفّح حسب الفئة</h2>
            </div>
            <p className="section-note">
              من الاقتصادية للفاخرة، كل فئة ليها استخدامها.
            </p>
          </div>

          <div className="type-grid">
            {carTypes.map((type) => {
              const TypeIcon = typeDetails[type].icon;
              const count = cars.filter((car) => car.type === type).length;
              return (
                <Link
                  key={type}
                  to={`/cars?type=${type}`}
                  className={`type-card type-card-${type.toLowerCase()}`}
                >
                  <span className="type-card-icon">
                    <TypeIcon />
                  </span>
                  <span className="type-card-copy">
                    <strong>{carTypeLabels[type]}</strong>
                    <span>{typeDetails[type].description}</span>
                  </span>
                  <span className="type-card-meta">
                    {formatNumber(count)} سيارات
                    <IconArrowLeft />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">بسيطة وواضحة</span>
              <h2>إزاي تحجز؟</h2>
            </div>
            <p className="section-note">3 خطوات وتبقى جاهز تستلم.</p>
          </div>

          <div className="steps-grid">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <article key={step.title} className="step-card">
                  <div className="step-top">
                    <span className="step-icon">
                      <StepIcon />
                    </span>
                    <span className="step-number" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-grid">
          <div className="stat">
            <strong>{formatNumber(cars.length)}+</strong>
            <span>موديل متاح</span>
          </div>
          <div className="stat">
            <strong>{formatNumber(cities.length)}</strong>
            <span>مدن للاستلام</span>
          </div>
          <div className="stat">
            <strong>{formatNumber(Math.round(averageRating * 10) / 10)}</strong>
            <span>متوسط التقييم</span>
          </div>
          <div className="stat">
            <strong>10%</strong>
            <span>خصم أسبوعي</span>
          </div>
        </div>
      </section>
    </>
  );
}
