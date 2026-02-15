import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Button } from "@heroui/react";
import MapUploadPage from "./pages/admin/maps/MapUploadPage";
import MapEditorPage from "./pages/admin/maps/MapEditorPage";

function Home() {
  return (
    <div className="flex h-screen items-center justify-center bg-background text-foreground">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Know Your Campus</h1>
        <Link to="/admin/maps/upload">
          <Button color="primary" variant="shadow" size="lg">
            Upload New Map
          </Button>
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/maps/upload" element={<MapUploadPage />} />
        <Route path="/admin/maps/:mapId/edit" element={<MapEditorPage />} />
      </Routes>
    </Router>
  );
}

export default App;
