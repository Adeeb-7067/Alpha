import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainComponent from './Com/Maincom.jsx';
import Car from './Com/carThreesixty.jsx';
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainComponent />} />
        <Route path="/car" element={<Car />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
