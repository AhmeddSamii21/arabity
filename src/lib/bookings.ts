import type { CarType } from "../data/cars";

export interface Booking {
  id: string;
  carId: string;
  carName: string;
  carType: CarType;
  pickupDate: string;
  returnDate: string;
  days: number;
  pricePerDay: number;
  subtotal: number;
  discount: number;
  total: number;
  customerName: string;
  phone: string;
  createdAt: string;
}

const STORAGE_KEY = "arabity:bookings:v1";

function isBooking(value: unknown): value is Booking {
  if (typeof value !== "object" || value === null) return false;
  const booking = value as Record<string, unknown>;
  return (
    typeof booking.id === "string" &&
    typeof booking.carId === "string" &&
    typeof booking.carName === "string" &&
    typeof booking.pickupDate === "string" &&
    typeof booking.returnDate === "string" &&
    typeof booking.days === "number" &&
    typeof booking.total === "number"
  );
}

export function getBookings(): Booking[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter(isBooking) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking): void {
  const bookings = getBookings();
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([booking, ...bookings]),
  );
}

export function deleteBooking(id: string): void {
  const bookings = getBookings().filter((booking) => booking.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

export function createBookingId(): string {
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `AR-${Date.now().toString(36).slice(-5).toUpperCase()}${random}`;
}
