import { Button } from "@heroui/react";

function App() {
  return (
    <div className="flex h-screen items-center justify-center bg-background text-foreground">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Know Your Campus</h1>
        <Button color="primary" variant="shadow" size="lg">
          Web Admin Portal
        </Button>
      </div>
    </div>
  );
}

export default App;
