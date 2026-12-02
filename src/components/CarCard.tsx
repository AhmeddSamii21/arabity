import { Link } from "react-router-dom";
import type { Car } from "../data/cars";
import { carTypeLabels, cityLabels } from "../data/cars";
import { formatEGP, formatRating } from "../lib/format";
import { CarIllustration } from "./CarIllustration";
import {
  IconArrowLeft,
  IconFuel,
  IconGear,
  IconMapPin,
  IconStar,
  IconUsers,
} from "./Icons";

interface CarCardProps {
  car: Car;
  to?: string;
}

export function CarCard({ car, to }: CarCardProps) {
  return (
    <Link to={to ?? `/cars/${car.id}`} className="car-card">
      <div className="car-card-visual">
        <span className={`type-badge type-${car.type.toLowerCase()}`}>
          {carTypeLabels[car.type]}
        </span>
        <span className="rating-badge">
          <IconStar />
          {formatRating(car.rating)}
        </span>
        <CarIllustration type={car.type} seed={car.id} />
      </div>

      <div className="car-card-body">
        <span className="car-brand">
          {car.brand} · {car.year}
        </span>
        <h3>{car.name}</h3>

        <div className="car-card-specs">
          <span>
            <IconUsers />
            {car.seats} مقاعد
          </span>
          <span>
            <IconGear />
            {car.transmission === "automatic" ? "أوتوماتيك" : "مانيوال"}
          </span>
          <span>
            <IconFuel />
            {car.fuel === "petrol"
              ? "بنزين"
              : car.fuel === "diesel"
                ? "ديزل"
                : "هجين"}
          </span>
          <span>
            <IconMapPin />
            {cityLabels[car.city]}
          </span>
        </div>

        <div className="car-card-footer">
          <div className="price">
            <strong>{formatEGP(car.pricePerDay)}</strong>
            <span>/ يوم</span>
          </div>
          <span className="details-link">
            التفاصيل
            <IconArrowLeft />
          </span>
        </div>
      </div>
    </Link>
  );
}
