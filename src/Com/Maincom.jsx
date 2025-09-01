import React, { useState, useRef, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaPlay, FaPause } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const MainComponent = () => {
  const carImages = [
    "https://mda.spinny.com/sp-file-system/public/2024-10-27/41a8a8b2a63b414d81c687c80d30ede2/raw/file.JPG?q=85",
    "https://mda.spinny.com/sp-file-system/public/2024-10-27/953c9ed5b8e24caea1816de9beb6f53d/raw/file.JPG?q=85&w=900&dpr=1.5",
    "https://mda.spinny.com/sp-file-system/public/2024-10-27/e7fb987326e3465dbbf6782dccee4d2c/raw/file.JPG?q=85&w=900&dpr=1.5",
    "https://mda.spinny.com/sp-file-system/public/2024-10-27/8d7b4bc2fdcf4188a934178e9d8cd167/raw/file.JPG?q=85&w=900&dpr=1.5",
    "https://mda.spinny.com/sp-file-system/public/2024-10-27/6eee2a4ff0cf411eac08bc7560dc8e08/raw/file.JPG?q=85&w=900&dpr=1.5",
    "https://mda.spinny.com/sp-file-system/public/2024-10-27/7bda23a875de4550b17b006ba26bc30e/raw/file.JPG?q=85&w=900",
    "https://mda.spinny.com/sp-file-system/public/2024-10-27/3bad01e406f9439684e5672e5c5bfdfd/raw/file.JPG?q=85&w=900",
    "https://mda.spinny.com/sp-file-system/public/2024-10-27/9ad12e88626f4b2ab24ea83e5fa302a0/raw/file.JPG?q=85&w=900",
  ];



  const [currentIndex, setCurrentIndex] = useState(0);
  const [invites, setInvites] = useState(50);
  const [duration, setDuration] = useState(12);
  const calculatedPrice = invites * duration * 100;

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? carImages.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === carImages.length - 1 ? 0 : prev + 1));
  };

  

  return (
    <>
    <Navbar/>
    <div className="max-w-4xl mx-auto p-4 space-y-8 bg-stone-50 min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-stone-900 mb-2">CAR VIEWER</h1>
        <p className="text-stone-600 text-sm">Explore vehicle details and features</p>
      </div>

      <div className="relative w-full h-[100%] overflow-hidden rounded-lg shadow-inner border border-stone-300">
        <img
          src={carImages[currentIndex]}
          alt="Car"
          className="w-full h-full object-cover"
        />
        <button
          onClick={prevImage}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-stone-800/80 text-stone-100 p-2 rounded-sm"
        >
          <FaChevronLeft size={14} />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-stone-800/80 text-stone-100 p-2 rounded-sm"
        >
          <FaChevronRight size={14} />
        </button>
        
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-stone-800 text-stone-100 px-3 py-1 text-xs rounded-sm">
          {currentIndex + 1} / {carImages.length}
        </div>
      </div>

      <div className="flex justify-center">
        <Link to="/car">
          <button className="px-5 py-2 bg-stone-800 text-stone-100 rounded-sm text-sm hover:bg-stone-700 transition-colors">
            VIEW IN 360°
          </button>
        </Link>
      </div>

      <div className="flex overflow-x-auto gap-2 py-2">
        {carImages.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Thumbnail ${index + 1}`}
            className={`w-16 h-12 object-cover rounded-sm cursor-pointer border ${
              index === currentIndex 
                ? "border-stone-800 border-2" 
                : "border-stone-400 opacity-80 hover:opacity-100"
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>

      <div className="p-5 bg-white rounded-lg shadow-sm border border-stone-200 space-y-5">
        <h2 className="text-lg font-semibold text-stone-900 border-b pb-2 border-stone-200">
          PRICE CALCULATOR
        </h2>
        
        <div>
          <div className="flex justify-between text-sm text-stone-700 mb-2">
            <span>Number of Invites: {invites}</span>
          </div>
          <input
            type="range"
            min={10}
            max={500}
            value={invites}
            onChange={(e) => setInvites(Number(e.target.value))}
            className="w-full accent-stone-800"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm text-stone-700 mb-2">
            <span>Duration: {duration} months</span>
          </div>
          <input
            type="range"
            min={1}
            max={60}
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full accent-stone-800"
          />
        </div>

        <div className="text-xl font-bold text-stone-900 pt-3 border-t border-stone-200">
          ₹ {calculatedPrice.toLocaleString()} total
        </div>
      </div>

      <div className="p-5 bg-white rounded-lg shadow-sm border border-stone-200">
        <h2 className="text-lg font-semibold text-stone-900 mb-4 border-b pb-2 border-stone-200">
          CAR OVERVIEW
        </h2>
        
        <div className="grid grid-cols-2 gap-4 text-stone-700">
          <div className="space-y-3">
            <div>
              <span className="font-medium text-stone-900">Model:</span> Tesla Model S
            </div>
            <div>
              <span className="font-medium text-stone-900">Year:</span> 2023
            </div>
            <div>
              <span className="font-medium text-stone-900">Mileage:</span> 15,000 km
            </div>
            <div>
              <span className="font-medium text-stone-900">Price:</span> ₹ 75,00,000
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <span className="font-medium text-stone-900">Color:</span> Midnight Silver
            </div>
            <div>
              <span className="font-medium text-stone-900">Transmission:</span> Automatic
            </div>
            <div>
              <span className="font-medium text-stone-900">Fuel Type:</span> Electric
            </div>
            <div>
              <span className="font-medium text-stone-900">Seating:</span> 5
            </div>
          </div>
        </div>
      </div>

   
    </div>
    </>

  );
};

export default MainComponent;