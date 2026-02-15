import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Button } from "@heroui/react";
import { auth } from "./lib/firebase";
import LoginPage from "./pages/LoginPage";
import MapUploadPage from "./pages/admin/maps/MapUploadPage";
import MapEditorPage from "./pages/admin/maps/MapEditorPage";

const Home = () => {
    const [user, setUser] = useState(null);
  
    useEffect(() => {
       // Check auth state
       const unsubscribe = auth.onAuthStateChanged((u) => setUser(u));
       return () => unsubscribe();
    }, []);
  
    return (
      <div className="flex h-screen items-center justify-center bg-background text-foreground relative">
        <div className="absolute top-4 right-4">
           {user ? (
             <div className="flex items-center gap-4">
                <span className="text-sm">Hi, {user.displayName}</span>
                <Button size="sm" color="danger" variant="light" onPress={() => auth.signOut()}>Logout</Button>
             </div>
           ) : (
             <Link to="/login">
               <Button size="sm" color="primary" variant="flat">Login</Button>
             </Link>
           )}
        </div>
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
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin/maps/upload" element={<MapUploadPage />} />
          <Route path="/admin/maps/:mapId/edit" element={<MapEditorPage />} />
        </Routes>
      </Router>
    );
  }

export default App;
