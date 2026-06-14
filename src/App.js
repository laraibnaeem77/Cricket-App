import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./App.css";

// Lazy loading
const Players = lazy(() => import("./pages/Players"));
const Teams = lazy(() => import("./pages/Teams"));
const Matches = lazy(() => import("./pages/Matches"));
const Tournaments = lazy(() => import("./pages/Tournaments"));
const ScoreCard = lazy(() => import("./pages/ScoreCard"));

const LoadingFallback = () => (  
  <div className="loading-fallback">
    <div className="spinner"></div>
    <p>Loading page...</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Matches />} />
          <Route path="/players" element={<Players />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/matches" element={<Matches />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/scorecard" element={<ScoreCard />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
