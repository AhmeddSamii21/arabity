import { HashRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { CarDetail } from "./pages/CarDetail";
import { Cars } from "./pages/Cars";
import { Home } from "./pages/Home";
import { MyBookings } from "./pages/MyBookings";
import { NotFound } from "./pages/NotFound";

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="cars" element={<Cars />} />
          <Route path="cars/:id" element={<CarDetail />} />
          <Route path="my-bookings" element={<MyBookings />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
