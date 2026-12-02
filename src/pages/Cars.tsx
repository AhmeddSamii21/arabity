import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CarCard } from "../components/CarCard";
import {
  IconArrowLeft,
  IconFilter,
  IconMapPin,
  IconSearch,
} from "../components/Icons";
import {
  carTypeLabels,
  carTypes,
  cars,
  cities,
  cityLabels,
  type CarType,
  type City,
  type Transmission,
} from "../data/cars";
import { daysBetween, isValidISODate } from "../lib/dates";
import { formatEGP, formatNumber } from "../lib/format";

const MAX_PRICE = 5000;
const MIN_PRICE = 1000;
const PRICE_STEP = 100;

function parseMaxPrice(value: string | null): number {
  if (value === null) return MAX_PRICE;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return MAX_PRICE;
  const clamped = Math.min(MAX_PRICE, Math.max(MIN_PRICE, parsed));
  return Math.round(clamped / PRICE_STEP) * PRICE_STEP;
}

function parseType(value: string | null): CarType | "" {
  return carTypes.includes(value as CarType) ? (value as CarType) : "";
}

function parseCity(value: string | null): City | "" {
  return cities.includes(value as City) ? (value as City) : "";
}

function parseTransmission(value: string | null): Transmission | "" {
  return value === "automatic" || value === "manual" ? value : "";
}

export function Cars() {
  const [searchParams, setSearchParams] = useSearchParams();
  const type = parseType(searchParams.get("type"));
  const city = parseCity(searchParams.get("city"));
  const maxPrice = parseMaxPrice(searchParams.get("maxPrice"));
  const [transmission, setTransmission] = useState<Transmission | "">("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const rawMaxPrice = searchParams.get("maxPrice");
    if (rawMaxPrice === null || rawMaxPrice === String(maxPrice)) return;
    const next = new URLSearchParams(searchParams);
    next.set("maxPrice", String(maxPrice));
    setSearchParams(next, { replace: true });
  }, [maxPrice, searchParams, setSearchParams]);

  const pickupDate = searchParams.get("pickup");
  const returnDate = searchParams.get("return");
  const hasValidDates =
    Boolean(pickupDate) &&
    Boolean(returnDate) &&
    isValidISODate(pickupDate ?? "") &&
    isValidISODate(returnDate ?? "") &&
    daysBetween(pickupDate ?? "", returnDate ?? "") > 0;

  const dateSuffix = hasValidDates
    ? `?pickup=${encodeURIComponent(pickupDate ?? "")}&return=${encodeURIComponent(returnDate ?? "")}`
    : "";

  const normalizedQuery = query.trim().toLowerCase();
  const filteredCars = cars.filter((car) => {
    if (type && car.type !== type) return false;
    if (city && car.city !== city) return false;
    if (transmission && car.transmission !== transmission) return false;
    if (car.pricePerDay > maxPrice) return false;
    if (
      normalizedQuery &&
      !`${car.name} ${car.brand}`.toLowerCase().includes(normalizedQuery)
    ) {
      return false;
    }
    return true;
  });

  const activeFilters = [
    type,
    city,
    transmission,
    query.trim(),
    maxPrice < MAX_PRICE ? "price" : "",
  ].filter(Boolean).length;

  function updateParam(key: "type" | "city", value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next, { replace: true });
  }

  function updateMaxPrice(value: number) {
    const next = new URLSearchParams(searchParams);
    if (value >= MAX_PRICE) {
      next.delete("maxPrice");
    } else {
      next.set("maxPrice", String(value));
    }
    setSearchParams(next, { replace: true });
  }

  function resetFilters() {
    setQuery("");
    setTransmission("");
    const next = new URLSearchParams();
    if (pickupDate) next.set("pickup", pickupDate);
    if (returnDate) next.set("return", returnDate);
    setSearchParams(next, { replace: true });
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="مسار التنقل">
            <Link to="/">الرئيسية</Link>
            <span aria-hidden="true">/</span>
            <span>السيارات</span>
          </nav>
          <h1>كل السيارات</h1>
          <p>
            قارن بين الموديلات والأسعار واختار العربية المناسبة لرحلتك.
          </p>
        </div>
      </section>

      <section className="section section-cars">
        <div className="container cars-layout">
          <aside className="filters-panel">
            <div className="filters-head">
              <h2>
                <IconFilter />
                الفلاتر
                {activeFilters > 0 && (
                  <span className="filter-count">
                    {formatNumber(activeFilters)}
                  </span>
                )}
              </h2>
              <button
                type="button"
                className="link-button"
                onClick={resetFilters}
              >
                إعادة تعيين
              </button>
            </div>

            <div className="filter-group">
              <span className="filter-label">نوع السيارة</span>
              <div className="chip-group">
                <button
                  type="button"
                  className={`filter-chip ${type === "" ? "active" : ""}`}
                  onClick={() => updateParam("type", "")}
                >
                  الكل
                </button>
                {carTypes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`filter-chip ${type === item ? "active" : ""}`}
                    onClick={() => updateParam("type", item)}
                  >
                    {carTypeLabels[item]}
                  </button>
                ))}
              </div>
            </div>

            <label className="field">
              <span>المدينة</span>
              <span className="input-with-icon">
                <IconMapPin />
                <select
                  value={city}
                  onChange={(event) => updateParam("city", event.target.value)}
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
              <span>ناقل الحركة</span>
              <select
                value={transmission}
                onChange={(event) =>
                  setTransmission(
                    parseTransmission(event.target.value) as Transmission | "",
                  )
                }
              >
                <option value="">الكل</option>
                <option value="automatic">أوتوماتيك</option>
                <option value="manual">مانيوال</option>
              </select>
            </label>

            <div className="range-group">
              <div className="range-head">
                <span className="filter-label">أقصى سعر لليوم</span>
                <strong>
                  {maxPrice >= MAX_PRICE ? "كل الأسعار" : formatEGP(maxPrice)}
                </strong>
              </div>
              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={100}
                value={maxPrice}
                onChange={(event) => updateMaxPrice(Number(event.target.value))}
                aria-label="أقصى سعر لليوم"
              />
              <div className="range-scale">
                <span>{formatEGP(MIN_PRICE)}</span>
                <span>{formatEGP(MAX_PRICE)}</span>
              </div>
            </div>
          </aside>

          <div className="cars-results">
            <div className="results-toolbar">
              <label className="search-input">
                <IconSearch />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="ابحث بالاسم أو الماركة..."
                  aria-label="ابحث بالاسم أو الماركة"
                />
              </label>
              <span className="results-count">
                <strong>{formatNumber(filteredCars.length)}</strong> سيارة متاحة
              </span>
            </div>

            {filteredCars.length > 0 ? (
              <div className="cars-grid cars-grid-list">
                {filteredCars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    to={`/cars/${car.id}${dateSuffix}`}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state empty-results">
                <span className="empty-icon">
                  <IconSearch />
                </span>
                <h3>مفيش سيارات مطابقة</h3>
                <p>جرّب تغيّر الفلاتر أو تبحث باسم تاني.</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={resetFilters}
                >
                  إعادة تعيين الفلاتر
                  <IconArrowLeft />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
