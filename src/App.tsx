import { Route, Routes } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import DiscoverPage from "./pages/DiscoverPage";
import GuidePage from "./pages/GuidePage";
import FacilitiesPage from "./pages/FacilitiesPage";
import EventsPage from "./pages/EventsPage";
import PlaceDetailPage from "./pages/PlaceDetailPage";
import RoutePage from "./pages/RoutePage";
import ProfilePage from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";
import DirectionsPage from "./pages/DirectionsPage";
import PlanPage from "./pages/PlanPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="discover" element={<DiscoverPage />} />
        <Route path="guide" element={<GuidePage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="facilities" element={<FacilitiesPage />} />
        <Route path="places/:id" element={<PlaceDetailPage />} />
        <Route path="routes/leisure" element={<RoutePage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="directions" element={<DirectionsPage />} />
        <Route path="plan" element={<PlanPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
