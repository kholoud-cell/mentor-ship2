import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#2d2438] text-white py-10 px-10 mt-20">
      <div className="flex justify-between items-center border-b border-gray-600 pb-6">
        <div className="flex items-center gap-2 font-bold text-xl">
           Bookshop
        </div>
        <div className="flex gap-6 text-sm">
          <a href="#">Home</a>
          <a href="#">Books</a>
          <a href="#">About Us</a>
        </div>
        <div className="flex gap-4 text-xl">
           {/* أيقونات السوشيال ميديا هنا */}
           <span>f</span> <span>ig</span> <span>yt</span> <span>x</span>
        </div>
      </div>
      <div className="flex justify-between items-center mt-6 text-xs text-gray-400">
        <p>&lt;Developed By&gt; EraaSoft &lt;All Copy Rights Reserved @2024</p>
        <div className="border border-gray-500 px-2 py-1 rounded">English 🌐</div>
      </div>
    </footer>
  );
};

export default Footer;