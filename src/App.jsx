import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Home from './pages/Home';
import FocusFlow from './pages/FocusFlow';
import PaletteAI from './pages/PaletteAI';
import MealCraft from './pages/MealCraft';
import CodeSnap from './pages/CodeSnap';
import MoodWell from './pages/MoodWell';
import BudgetWise from './pages/BudgetWise';
import TravelMap from './pages/TravelMap';
import FitPulse from './pages/FitPulse';
import SoundScape from './pages/SoundScape';
import LearnPath from './pages/LearnPath';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ height: '100vh', overflow: 'hidden', willChange: 'transform, opacity' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/focusflow" element={<FocusFlow />} />
          <Route path="/paletteai" element={<PaletteAI />} />
          <Route path="/mealcraft" element={<MealCraft />} />
          <Route path="/codesnap" element={<CodeSnap />} />
          <Route path="/moodwell" element={<MoodWell />} />
          <Route path="/budgetwise" element={<BudgetWise />} />
          <Route path="/travelmap" element={<TravelMap />} />
          <Route path="/fitpulse" element={<FitPulse />} />
          <Route path="/soundscape" element={<SoundScape />} />
          <Route path="/learnpath" element={<LearnPath />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
