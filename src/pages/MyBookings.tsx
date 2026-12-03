import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { CarIllustration } from "../components/CarIllustration";
import {
  IconArrowLeft,
  IconCalendar,
  IconCheckCircle,
  IconClipboard,
  IconPhone,
  IconShield,
  IconTrash,
  IconUsers,
} from "../components/Icons";
import { cityLabels, getCarById } from "../data/cars";
import { deleteBooking, getBookings, type Booking } from "../lib/bookings";
import { formatArabicDate } from "../lib/dates";
import { formatDays, formatEGP } from "../lib/format";

export function MyBookings() {
  const [bookings, setBookings] = useState(() => getBookings());
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);

  useEffect(() => {
    if (!cancelTarget) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setCancelTarget(null);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [cancelTarget]);

  function confirmCancel() {
    if (!cancelTarget) return;
    deleteBooking(cancelTarget.id);
    setBookings((current) =>
      current.filter((booking) => booking.id !== cancelTarget.id),
    );
    setCancelTarget(null);
  }

  return (
    <>
      <section className="page-hero page-hero-bookings">
        <div className="container">
          <nav className="breadcrumbs" aria-label="مسار التنقل">
            <Link to="/">الرئيسية</Link>
            <span aria-hidden="true">/</span>
            <span>حجوزاتي</span>
          </nav>
          <h1>حجوزاتي</h1>
          <p>كل الحجوزات اللي سجلتها محفوظة هنا على هذا الجهاز.</p>
        </div>
      </section>

      <section className="section section-cars">
        <div className="container">
          {bookings.length === 0 ? (
            <div className="empty-state empty-bookings">
              <span className="empty-icon">
                <IconClipboard />
              </span>
              <h2>مفيش حجوزات لحد الآن</h2>
              <p>
                اختار العربية اللي تعجبك، حدّد مواعيدك، وحجزك هيظهر هنا فورًا.
              </p>
              <Link to="/cars" className="btn btn-primary">
                تصفح السيارات
                <IconArrowLeft />
              </Link>
            </div>
          ) : (
            <>
              <div className="bookings-note">
                <IconShield />
                <span>
                  عندك {bookings.length} حجز محفوظ على هذا الجهاز. البيانات
                  تجريبية ولا يتم تحصيل أي مبلغ.
                </span>
              </div>

              <div className="bookings-list">
                {bookings.map((booking) => {
                  const car = getCarById(booking.carId);
                  return (
                    <article key={booking.id} className="booking-card">
                      <div className="booking-card-visual">
                        <CarIllustration
                          type={booking.carType}
                          seed={booking.carId}
                        />
                      </div>

                      <div className="booking-card-body">
                        <div className="booking-card-head">
                          <div>
                            <span className="status-pill">
                              <IconCheckCircle />
                              حجز مسجّل
                            </span>
                            <h2>{booking.carName}</h2>
                            {car && (
                              <span className="booking-city">
                                الاستلام من {cityLabels[car.city]} · {car.year}
                              </span>
                            )}
                          </div>
                          <span className="booking-id">
                            <span>رقم الحجز</span>
                            <strong dir="ltr">{booking.id}</strong>
                          </span>
                        </div>

                        <div className="booking-dates">
                          <div className="booking-date">
                            <span>الاستلام</span>
                            <strong>
                              <IconCalendar />
                              {formatArabicDate(booking.pickupDate)}
                            </strong>
                          </div>
                          <span
                            className="booking-date-arrow"
                            aria-hidden="true"
                          >
                            <IconArrowLeft />
                          </span>
                          <div className="booking-date">
                            <span>العودة</span>
                            <strong>
                              <IconCalendar />
                              {formatArabicDate(booking.returnDate)}
                            </strong>
                          </div>
                        </div>

                        <div className="booking-facts">
                          <span>
                            <IconCalendar />
                            المدة: {formatDays(booking.days)}
                          </span>
                          <span>
                            <IconUsers />
                            باسم {booking.customerName}
                          </span>
                          <span dir="ltr">
                            <IconPhone />
                            {booking.phone}
                          </span>
                        </div>
                      </div>

                      <div className="booking-card-side">
                        <div className="booking-card-total">
                          <span>الإجمالي</span>
                          <strong>{formatEGP(booking.total)}</strong>
                          {booking.discount > 0 ? (
                            <span className="discount-note">
                              شامل خصم {formatEGP(booking.discount)}
                            </span>
                          ) : (
                            <span className="discount-note muted">
                              {formatEGP(booking.pricePerDay)} / يوم
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          className="booking-cancel"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setCancelTarget(booking);
                          }}
                        >
                          <IconTrash />
                          إلغاء الحجز
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="bookings-footer">
                <Link to="/cars" className="btn btn-primary">
                  احجز سيارة أخرى
                  <IconArrowLeft />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {cancelTarget &&
        createPortal(
          <div
            className="cancel-dialog-overlay"
            onClick={(event) => {
              if (event.target === event.currentTarget) setCancelTarget(null);
            }}
          >
            <div
              className="cancel-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cancel-dialog-title"
              aria-describedby="cancel-dialog-text"
            >
              <span className="cancel-dialog-icon" aria-hidden="true">
                <IconTrash />
              </span>
              <h2 id="cancel-dialog-title">إلغاء الحجز</h2>
              <p id="cancel-dialog-text">
                متأكد إنك عايز تلغي حجز {cancelTarget.carName}؟
                <br />
                متنساش إنك مش هتقدر ترجّعه بعد كده.
              </p>
              <div className="cancel-dialog-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  autoFocus
                  onClick={() => setCancelTarget(null)}
                >
                  تراجع
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={confirmCancel}
                >
                  تأكيد الإلغاء
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
