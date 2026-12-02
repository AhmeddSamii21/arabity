import { useState } from "react";
import { Link } from "react-router-dom";
import { CarIllustration } from "../components/CarIllustration";
import {
  IconArrowLeft,
  IconCalendar,
  IconCheckCircle,
  IconClipboard,
  IconPhone,
  IconShield,
} from "../components/Icons";
import { cityLabels, getCarById } from "../data/cars";
import { getBookings } from "../lib/bookings";
import { formatArabicDate } from "../lib/dates";
import { formatDays, formatEGP } from "../lib/format";

export function MyBookings() {
  const [bookings] = useState(() => getBookings());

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
                                الاستلام من {cityLabels[car.city]}
                              </span>
                            )}
                          </div>
                          <span className="booking-id" dir="ltr">
                            {booking.id}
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
                          <span className="booking-date-arrow" aria-hidden="true">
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
                          <span>{formatDays(booking.days)}</span>
                          <span>باسم {booking.customerName}</span>
                          <span dir="ltr">
                            <IconPhone />
                            {booking.phone}
                          </span>
                        </div>
                      </div>

                      <div className="booking-card-total">
                        <span>الإجمالي</span>
                        <strong>{formatEGP(booking.total)}</strong>
                        {booking.discount > 0 ? (
                          <span className="discount-note">
                            شامل خصم 10%
                          </span>
                        ) : (
                          <span className="discount-note muted">
                            {formatEGP(booking.pricePerDay)} / يوم
                          </span>
                        )}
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
    </>
  );
}
