// Other libraries not belonging to this project.
import {
  BrowserRouter as Router,
  Routes,
  Route,
  BrowserRouter,
} from "react-router-dom";
import React, { useState } from "react";

// Pages and other stuff belongin to this project
import "./App.css";
import Dashboard from "./pages/Dashboard";
import LandingPage from "./pages/LandingPage";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { TooltipProvider } from "./components/shadcn/ui/tooltip";
import Auth from "./pages/Auth";

function App() {
  return (
    <>
      <DndProvider backend={HTML5Backend}>
        <TooltipProvider>
          <Router>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/auth" element={<Auth />} />
            </Routes>
          </Router>
        </TooltipProvider>
      </DndProvider>
    </>
  );
}

export default App;
