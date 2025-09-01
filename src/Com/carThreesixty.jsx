import React, { useState, useRef, useEffect } from "react";
import Navbar from "./Navbar";

const CarViewer = () => {
  // Car images
  const carImages = [
    "/car/file (1).avif",
    "/car/file (2).avif",
    "/car/file (3).avif",
    "/car/file (4).avif",
    "/car/file (5).avif",
    "/car/file (6).avif",
    "/car/file (7).avif",
    "/car/file (8).avif",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);



  const handleMouseDown = (e) => {
    setIsDragging(true);
    startX.current = e.clientX;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const diff = e.clientX - startX.current;

    if (Math.abs(diff) > 30) {
      if (diff > 0) {
        setCurrentIndex((prev) => (prev - 1 + carImages.length) % carImages.length);
      } else {
        setCurrentIndex((prev) => (prev + 1) % carImages.length);
      }
      startX.current = e.clientX;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % carImages.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + carImages.length) % carImages.length);
  };

  

  return (
    <>
    <Navbar/>
    <div className="flex flex-col items-center justify-center min-h-screen bg-stone-100 text-stone-800 p-4 font-sans">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold mb-2 text-stone-900">360° CAR VIEWER</h1>
        <p className="text-stone-600 text-sm">Drag horizontally to rotate view</p>
      </div>

      <div className="relative w-full max-w-2xl aspect-video bg-stone-200 rounded-lg overflow-hidden shadow-inner border border-stone-300">
        <div
          className="relative w-full h-full cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <img
            src={carImages[currentIndex]}
            alt={`Car view ${currentIndex + 1}`}
            className="w-full h-full object-contain select-none"
            draggable={false}
          />

          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-stone-800/80 text-stone-100 p-2 rounded-sm"
            aria-label="Previous frame"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-stone-800/80 text-stone-100 p-2 rounded-sm"
            aria-label="Next frame"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-stone-800 text-stone-100 px-3 py-1 text-xs rounded-sm">
            {currentIndex + 1} / {carImages.length}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-6">
       
        
        <div className="text-sm text-stone-600">
          Drag or use arrows to navigate
        </div>
      </div>
    </div>
    </>

  );
};

export default CarViewer;