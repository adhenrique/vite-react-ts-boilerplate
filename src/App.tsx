import { BrowserRouter, Routes, Route } from 'react-router-dom';

function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">Vite + React + TS</h1>
        <p className="text-muted-foreground text-lg max-w-lg mx-auto">
          A clean boilerplate ready for your next project, set up with Tailwind CSS, Shadcn UI, React Router, Husky, and
          standard linting.
        </p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
