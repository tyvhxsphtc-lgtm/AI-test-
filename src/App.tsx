import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Workflows } from './pages/Workflows';
import { Signal } from './pages/Signal';
import { Method } from './pages/Method';
import { Audit } from './pages/Audit';
import { LoadingScreen } from './components/LoadingScreen';
import { GsapEffects } from './components/GsapEffects';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div
        style={{
          opacity: isLoading ? 0 : 1,
          transition: "opacity 0.5s ease-out",
        }}
      >
        <BrowserRouter>
          <GsapEffects />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signal" element={<Signal />} />
            <Route path="/workflows" element={<Workflows />} />
            <Route path="/method" element={<Method />} />
            <Route path="/audit" element={<Audit />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}
