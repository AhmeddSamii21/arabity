import { Link } from "react-router-dom";
import { IconArrowLeft, IconCar } from "../components/Icons";

export function NotFound() {
  return (
    <section className="section">
      <div className="container empty-state">
        <span className="empty-icon">
          <IconCar />
        </span>
        <h1>الصفحة غير موجودة</h1>
        <p>الرابط اللي بتدور عليه مش موجود. خلينا نرجّعك للطريق الصح.</p>
        <Link to="/" className="btn btn-primary">
          العودة للرئيسية
          <IconArrowLeft />
        </Link>
      </div>
    </section>
  );
}
