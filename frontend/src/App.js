import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PaginaEcoconciencia from "./components/PaginaEcoconciencia";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PaginaEcoconciencia />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;