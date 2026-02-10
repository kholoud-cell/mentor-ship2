import React from 'react';
import libraryImg from '../assets/Library-bg.jpg'; 

const Hero = () => {
  return (
    <div className="w-full h-[350px] relative overflow-hidden">
      {/* الصورة */}
      <img 
        src={libraryImg} 
        alt="Library Books" 
        className="w-full h-full object-cover"
      />
     
      <div className="absolute inset-0 bg-black/40"></div>
    </div>
  );
};

export default Hero;