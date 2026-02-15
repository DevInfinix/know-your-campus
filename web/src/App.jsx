import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from "./pages/LoginPage";
import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./pages/admin/Dashboard";
import CommitteesPage from "./pages/admin/committees/CommitteesPage";
import EventCreatorPage from "./pages/admin/events/EventCreatorPage";
import MapUploadPage from "./pages/admin/maps/MapUploadPage";
import MapEditorPage from "./pages/admin/maps/MapEditorPage";

const App = () => {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          {/* Protected Dashboard Routes */}
          <Route element={<DashboardLayout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/admin/maps" element={<div className="p-10 text-white">Maps List (Coming Soon)</div>} />
              <Route path="/admin/maps/upload" element={<MapUploadPage />} />
              <Route path="/admin/maps/:mapId/edit" element={<MapEditorPage />} />
              <Route path="/admin/committees" element={<CommitteesPage />} />
             <Route path="/admin/events" element={<EventCreatorPage />} />
             <Route path="/admin/settings" element={<div className="p-10 text-white">Settings (Coming Soon)</div>} />
          </Route>
        </Routes>
      </Router>
    );
  }

export default App;
