import React from 'react';

import libraryImg from '../assets/Library-bg.jpg'; 

const Header = () => {
  return (
    <header className="w-full">
      {/* 1. شريط التنقل العلوي (The Navbar) */}
      <nav className="flex justify-between items-center py-4 px-10 bg-white border-b border-gray-100">
        <div className="flex items-center gap-10">
          {/* Logo */}
          <div className="flex items-center gap-2 font-bold text-xl text-gray-800">
            <div className="bg-gray-800 text-white p-1 rounded">
               {/* أيقونة الكتاب الصغيرة */}
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            </div>
            Bookshop
          </div>

          {/* Links */}
          <ul className="hidden md:flex gap-8 font-medium text-gray-700">
            <li><a href="/" className="hover:text-[#d61f69]">Home</a></li>
            <li><a href="/books" className="hover:text-[#d61f69]">Books</a></li>
            <li><a href="/about" className="hover:text-[#d61f69]">About us</a></li>
          </ul>
        </div>

        {/* Auth Buttons */}
        <div className="flex gap-4">
          <button className="bg-[#d61f69] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#b51958] transition shadow-md">
            Log in
          </button>
          <button className="border-2 border-[#d61f69] text-[#d61f69] px-6 py-2 rounded-lg font-semibold hover:bg-[#fff0f5] transition">
            Sign Up
          </button>
        </div>
      </nav>

      {/* 2. قسم صورة الكتب (Hero Section) */}
      <div className="relative h-[280px] w-full overflow-hidden">
        <img 
          src={libraryImg} 
          alt="Library Background" 
          className="w-full h-full object-cover"
        />
        {/* طبقة تظليل خفيفة (Overlay) لتعطي شكل التصميم الأصلي */}
        <div className="absolute inset-0 bg-black/30 shadow-inner"></div>
      </div>
    </header>
  );
};

export default Header;