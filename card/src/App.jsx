import React from "react";
import Card from "./component/Card";
import stays from "./staysData";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header / Navbar */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto flex justify-between items-center p-4">
          {/* Logo */}
          <h1 className="text-2xl font-bold text-blue-600">StayFinder</h1>

          {/* Nav Links */}
          <nav className="space-x-6">
            <a
              href="#home"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-6" id="home">
        <h1 className="text-3xl font-bold text-center mb-6">🏡 My Stays</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {stays.map((stay) => (
            <Card
              key={stay.id}
              image={stay.image}
              title={stay.title}
              price={stay.price}
              rating={stay.rating}
            />
          ))}
        </div>
      </main>

      {/* About Section */}
      <section id="about" className="bg-white p-6 text-center">
        <h2 className="text-2xl font-semibold mb-2">About Us</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          StayFinder helps you find the perfect stays at the best prices. Whether
          you’re traveling for business or leisure, we’ve got the right place for you.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gray-200 p-6 text-center">
        <h2 className="text-2xl font-semibold mb-2">Contact Us</h2>
        <p className="text-gray-600">
          📧 Email: support@stayfinder.com | ☎ Phone: +91 98765 43210
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white text-center p-4">
        <p>© {new Date().getFullYear()} StayFinder. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

