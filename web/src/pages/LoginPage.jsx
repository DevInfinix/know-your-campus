
import { useEffect } from 'react';
import { Button, Card, CardBody } from "@heroui/react";
import { GoogleAuthProvider, signInWithPopup, onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate('/'); // Redirect to home if logged in
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed", error);
      alert("Login failed: " + error.message);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-background text-foreground p-4">
      <Card className="max-w-md w-full">
        <CardBody className="flex flex-col gap-6 items-center p-8">
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <p className="text-default-500 text-center">
            Sign in to manage the campus map, committees, and events.
          </p>
          <Button 
            color="primary" 
            size="lg" 
            className="w-full font-semibold"
            onPress={handleLogin}
          >
            Sign in with Google
          </Button>
        </CardBody>
      </Card>
    </div>
  );
};

export default LoginPage;
