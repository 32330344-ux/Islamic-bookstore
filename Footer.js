import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="text-blue-400 text-xl font-semibold mb-4">Here your day starts</h3>
          <p className="leading-relaxed">
            Discover books that nurture your heart and strength your faith.
          </p>
        </div>
        <div>
          <h3 className="text-blue-400 text-xl font-semibold mb-4">Contact Info</h3>
          <p className="mb-2">📧 info@Islamic Book Store.com</p>
          <p className="mb-2">📞 +961 0000000</p>
          <p>📍 Saida</p>
        </div>
      </div>
      <div className="text-center pt-8 mt-8 border-t border-gray-700">
        <p className="text-gray-400">
          &copy; 2025 Islamic Book Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;