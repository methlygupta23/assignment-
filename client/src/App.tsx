import { BrowserRouter, Route, Routes } from 'react-router-dom';

function PlaceholderHome() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay flex items-center justify-center p-8">
      <div className="max-w-xl text-center space-y-4">
        <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground">
          <span className="w-8 h-px bg-foreground/30" />
          Lexicon
        </span>
        <h1 className="font-display text-5xl tracking-tight">Ten texts in. One sharp analysis out.</h1>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<PlaceholderHome />} />
      </Routes>
    </BrowserRouter>
  );
}
