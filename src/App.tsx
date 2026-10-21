import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./components/Home";
import { StrategyRoadmap } from "./components/StrategyRoadmap";
import { Legal } from "./components/Legal";
import { KnowledgeBasePage } from "./components/KnowledgeBasePage";
import { ScientificMethodology } from "./components/ScientificMethodology";
import { OpenAccessBenchmark } from "./components/OpenAccessBenchmark";
import { ScrollToTop } from "./components/ScrollToTop";
import { DisclaimerBanner } from "./components/DisclaimerBanner";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/strategy" element={<StrategyRoadmap />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="/knowledge" element={<KnowledgeBasePage />} />
        <Route path="/methodology" element={<ScientificMethodology />} />
        <Route path="/open-access" element={<OpenAccessBenchmark />} />
      </Routes>
      <DisclaimerBanner />
    </BrowserRouter>
  );
}

