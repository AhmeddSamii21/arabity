import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import type { Car } from "../data/cars";
import { cityLabels } from "../data/cars";
import {
  createBookingId,
  saveBooking,
  type Booking,
} from "../lib/bookings";
import {
  addDaysISO,
  daysBetween,
  formatArabicDate,
  isValidISODate,
  todayISO,
} from "../lib/dates";
import { formatDays, formatEGP } from "../lib/format";
import {
  IconArrowLeft,
  IconCalendar,
  IconCheckCircle,
  IconMapPin,
  IconPhone,
} from "./Icons";

interface BookingWidgetProps {
  car: Car;
  initialPickup?: string;
  initialReturn?: string;
}

const PHONE_PATTERN = /^01\d{9}$/;
const DATE_ERROR = "تاريخ العودة يجب أن يكون بعد تاريخ الاستلام.";
const NAME_ERROR = "اكتب اسمك بالكامل (3 أحرف على الأقل).";
const PHONE_ERROR = "رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 01.";

function getInitialDates(pickup?: string, returnDate?: string) {
  const today = todayISO();
  const safePickup =
    pickup && isValidISODate(pickup) && pickup >= today
      ? pickup
      : addDaysISO(today, 1);
  const safeReturn =
    returnDate &&
    isValidISODate(returnDate) &&
    daysBetween(safePickup, returnDate) > 0
      ? returnDate
      : addDaysISO(safePickup, 3);

  return { pickup: safePickup, returnDate: safeReturn };
}

export function BookingWidget({
  car,
  initialPickup,
  initialReturn,
}: BookingWidgetProps) {
  const initialDates = getInitialDates(initialPickup, initialReturn);
  const [pickupDate, setPickupDate] = useState(initialDates.pickup);
  const [returnDate, setReturnDate] = useState(initialDates.returnDate);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(
    null,
  );

  const days = daysBetween(pickupDate, returnDate);
  const datesValid = days > 0;
  const subtotal = datesValid ? car.pricePerDay * days : 0;
  const discount = days >= 7 ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  useEffect(() => {
    if (!error) return;
    if (
      (error === DATE_ERROR && datesValid) ||
      (error === NAME_ERROR && customerName.trim().length >= 3) ||
      (error === PHONE_ERROR && PHONE_PATTERN.test(phone))
    ) {
      setError(null);
    }
  }, [customerName, datesValid, error, phone]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!datesValid) {
      setError(DATE_ERROR);
      return;
    }

    if (customerName.trim().length < 3) {
      setError(NAME_ERROR);
      return;
    }

    if (!PHONE_PATTERN.test(phone)) {
      setError(PHONE_ERROR);
      return;
    }

    const booking: Booking = {
      id: createBookingId(),
      carId: car.id,
      carName: car.name,
      carType: car.type,
      pickupDate,
      returnDate,
      days,
      pricePerDay: car.pricePerDay,
      subtotal,
      discount,
      total,
      customerName: customerName.trim(),
      phone,
      createdAt: new Date().toISOString(),
    };

    saveBooking(booking);
    setConfirmedBooking(booking);
    setError(null);
  }

  if (confirmedBooking) {
    return (
      <aside
        className="booking-widget booking-success"
        aria-live="polite"
        aria-label="تأكيد الحجز"
      >
        <div className="success-hero">
          <span className="success-icon">
            <IconCheckCircle />
          </span>
          <span className="success-eyebrow">خطوة أخيرة وخلصت</span>
          <h3>تم تسجيل الحجز</h3>
          <p className="success-text">
            كل التفاصيل محفوظة في حجوزاتك على هذا الجهاز.
          </p>
        </div>

        <div className="booking-reference">
          <span>رقم الحجز</span>
          <strong dir="ltr">{confirmedBooking.id}</strong>
        </div>

        <dl className="success-summary">
          <div>
            <dt>السيارة</dt>
            <dd>{confirmedBooking.carName}</dd>
          </div>
          <div>
            <dt>الاستلام</dt>
            <dd>{formatArabicDate(confirmedBooking.pickupDate)}</dd>
          </div>
          <div>
            <dt>العودة</dt>
            <dd>{formatArabicDate(confirmedBooking.returnDate)}</dd>
          </div>
          <div>
            <dt>المدة</dt>
            <dd>{formatDays(confirmedBooking.days)}</dd>
          </div>
          <div>
            <dt>الاسم</dt>
            <dd>{confirmedBooking.customerName}</dd>
          </div>
          <div>
            <dt>الموبايل</dt>
            <dd dir="ltr">{confirmedBooking.phone}</dd>
          </div>
          <div>
            <dt>الإجمالي الفرعي</dt>
            <dd>{formatEGP(confirmedBooking.subtotal)}</dd>
          </div>
          {confirmedBooking.discount > 0 && (
            <div className="discount-row">
              <dt>خصم 10%</dt>
              <dd>- {formatEGP(confirmedBooking.discount)}</dd>
            </div>
          )}
          <div className="total-row">
            <dt>الإجمالي</dt>
            <dd>{formatEGP(confirmedBooking.total)}</dd>
          </div>
        </dl>

        <Link to="/my-bookings" className="btn btn-primary btn-block">
          عرض حجوزاتي
          <IconArrowLeft />
        </Link>
        <Link to="/cars" className="btn btn-ghost btn-block">
          تصفح سيارات أخرى
        </Link>
        <p className="booking-note">بيانات تجريبية — لا يتم تحصيل أي مبلغ.</p>
      </aside>
    );
  }

  return (
    <aside className="booking-widget" aria-label="نموذج حجز السيارة">
      <div className="booking-widget-head">
        <div className="widget-title">
          <span className="widget-eyebrow">
            <span className="widget-live-dot" aria-hidden="true" />
            احجز في دقيقة
          </span>
          <h3>احجز هذه السيارة</h3>
        </div>
        <div className="widget-price">
          <strong>{formatEGP(car.pricePerDay)}</strong>
          <span>/ يوم</span>
        </div>
      </div>

      <p className="widget-location">
        <IconMapPin />
        الاستلام من {cityLabels[car.city]}
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="date-fields">
          <label className="field">
            <span>تاريخ الاستلام</span>
            <span className="input-with-icon">
              <IconCalendar />
              <input
                type="date"
                value={pickupDate}
                min={todayISO()}
                onChange={(event) => setPickupDate(event.target.value)}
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
                min={pickupDate || todayISO()}
                onChange={(event) => setReturnDate(event.target.value)}
                required
              />
            </span>
          </label>
        </div>

        {!datesValid && <p className="inline-warning">{DATE_ERROR}</p>}

        <div className="booking-summary">
          <div>
            <span>المدة</span>
            <strong>{formatDays(days)}</strong>
          </div>
          <div>
            <span>سعر اليوم</span>
            <strong>{formatEGP(car.pricePerDay)}</strong>
          </div>
          <div>
            <span>الإجمالي الفرعي</span>
            <strong>{datesValid ? formatEGP(subtotal) : "—"}</strong>
          </div>
          {days >= 7 && (
            <div className="discount-row">
              <span>خصم 10% لمدة 7 أيام أو أكثر</span>
              <strong>- {formatEGP(discount)}</strong>
            </div>
          )}
          <div className="total-row">
            <span>الإجمالي</span>
            <strong>{datesValid ? formatEGP(total) : "—"}</strong>
          </div>
        </div>

        <div className="booking-fields">
          <label className="field">
            <span>الاسم بالكامل</span>
            <input
              type="text"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="مثال: أحمد سامي"
              autoComplete="name"
              required
            />
          </label>

          <label className="field">
            <span>رقم الموبايل</span>
            <span className="input-with-icon">
              <IconPhone />
              <input
                type="tel"
                inputMode="numeric"
                dir="ltr"
                value={phone}
                onChange={(event) =>
                  setPhone(event.target.value.replace(/\D/g, "").slice(0, 11))
                }
                placeholder="01xxxxxxxxx"
                autoComplete="tel"
                maxLength={11}
                required
              />
            </span>
          </label>
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn-primary btn-block btn-lg">
          تأكيد الحجز
          <IconArrowLeft />
        </button>
        <p className="booking-note">بيانات تجريبية — لا يتم تحصيل أي مبلغ.</p>
      </form>
    </aside>
  );
}
