import React from "react";

function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 min-h-screen">
      <div className="text-center mb-12 py-12 px-8 bg-blue-500 text-white rounded-xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Islamic Bookstore</h1>
        <p className="text-xl opacity-95 max-w-3xl mx-auto">
          Welcome to <strong>Islamic Bookstore</strong>, your trusted online destination for authentic and carefully selected Islamic books. Our mission is to make Islamic knowledge accessible, reliable, and engaging for readers of all ages.
        </p>
      </div>

      <section className="bg-white p-8 rounded-xl shadow-lg">
        <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4 pb-2 border-b-4 border-blue-500">Who We Are</h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-4">
                Islamic Bookstore is a specialist online bookseller dedicated to authentic Islamic literature. We stock verified Arabic editions and high-quality translated works across Quranic studies, Tafsir, Hadith, Fiqh, Aqeedah, biography, and contemporary Islamic scholarship. Our catalogue is curated with input from scholars and trusted publishers to ensure accuracy and provenance.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg mb-4">
                We serve students, imams, researchers, and general readers by offering both classic and modern titles, and by making rare or scholarly works easier to obtain. We also provide recommended reading lists, study-group resources, and occasional online events to support learning and community engagement.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                Our commitment is to authenticity, respectful presentation, and reliable service — from transparent product details and condition reporting to secure ordering and prompt support.
              </p>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 pb-2 border-b-4 border-blue-500">What We Offer</h2>
          <p className="text-gray-600 leading-relaxed text-lg mb-6 max-w-4xl">
            We offer a curated collection covering Quran, Hadith, Seerah, Islamic studies, Arabic learning, and children’s Islamic literature. Whether you are beginning your journey of learning or deepening your understanding, we aim to provide books that inspire, educate, and illuminate the heart.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            <div className="p-6 bg-gray-50 rounded-lg transition-transform duration-300 hover:-translate-y-1">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">📚 Original Books</h3>
              <p className="text-gray-600">The place you trust.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg transition-transform duration-300 hover:-translate-y-1">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">🔍 Easy Discovery</h3>
              <p className="text-gray-600">Our intuitive search system helps you find exactly what you're looking for.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg transition-transform duration-300 hover:-translate-y-1">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">💳 Secure Shopping</h3>
              <p className="text-gray-600">Shop with confidence using our encrypted payment system.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg transition-transform duration-300 hover:-translate-y-1">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">🚀 Fast Delivery</h3>
              <p className="text-gray-600">Get your books delivered quickly within 3 days.</p>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 pb-2 border-b-4 border-blue-500">Our Values</h2>
          <ul className="space-y-3">
            <li className="p-4 bg-gray-50 border-l-4 border-blue-500 rounded">
              <strong className="text-gray-800">Quality:</strong> We carefully curate our collection to ensure the best reading experience.
            </li>
            <li className="p-4 bg-gray-50 border-l-4 border-blue-500 rounded">
              <strong className="text-gray-800">Accessibility:</strong> Books should be available to everyone, regardless of location or budget.
            </li>
            <li className="p-4 bg-gray-50 border-l-4 border-blue-500 rounded">
              <strong className="text-gray-800">Community:</strong> We foster a community of readers who share knowledge and recommendations.
            </li>
            <li className="p-4 bg-gray-50 border-l-4 border-blue-500 rounded">
              <strong className="text-gray-800">Innovation:</strong> We continuously improve our platform to enhance your shopping experience.
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-pink-400 to-red-500 text-white p-8 rounded-xl mt-8">
          <div className="bg-blue-500 text-white p-8 rounded-xl mt-8">
          <h2 className="text-3xl font-bold mb-4 pb-2 border-b-2 border-white">Why Choose Us?</h2>
          <p className="text-lg opacity-95">
            We prioritize authenticity and accessibility. Benefits include verified publisher sources, careful condition reporting for physical copies, competitive pricing, secure payments, and dependable delivery. Our customer support assists with inquiries about editions, translations, and academic recommendations.
          </p>
          <p className="text-lg opacity-95 mt-4">
            We also support educators and students with bulk orders, curated reading lists, and occasional workshops. If you need help finding a specific title or edition, contact our support team and we will assist you.
          </p>
        </div>
        </div>
      </section>
    </div>
  );
}

export default About;