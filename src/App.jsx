import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ResetPasswordForm from './components/Resetpasswordform';
import Footer from './components/Footer';

function App() {
  return (
    // استخدام flex-col و min-h-screen يضمن أن الفوتر يظل في الأسفل دائماً
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* 1. الناف بار (بدون الصورة بداخله) */}
      <Navbar />

      {/* 2. ملف الصورة المستقل (الذي اتفقنا عليه) */}
      {/* هذا الملف هو المسؤول عن عرض صورة الكتب فقط */}
      <Hero />

      {/* 3. الجزء الخاص بالفورم (Reset Password) */}
      {/* أضفنا py-10 لعمل مسافة مريحة فوق وتحت الفورم */}
      <main className="flex-grow flex items-center justify-center py-10">
        <ResetPasswordForm />
      </main>

      {/* 4. الفوتر الداكن في أسفل الصفحة */}
      <Footer />
      
    </div>
  );
}

export default App;