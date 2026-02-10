import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-between bg-background">

      {/* Navbar */}
      <nav className="relative z-10 w-full flex items-center justify-between px-6 md:px-12 py-6">
        <h1 className="text-2xl md:text-3xl font-bold text-primary tracking-widest drop-shadow-md">
          Foundify
        </h1>
        <Link
          to="/login"
          className="text-sm md:text-base font-medium px-5 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-background shadow-md hover:shadow-lg transition-all duration-300"
        >
          Login
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center text-center mt-16 md:mt-24 px-4 md:px-0">
        {/* Hero Text */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-800 leading-snug max-w-4xl mb-6 animate-hero-text">
          Find what was lost. <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary animate-text-gradient">
            Return what was found.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-md sm:text-lg md:text-xl text-gray-600 max-w-2xl mb-12 animate-subtext">
          Foundify helps people reconnect with their lost items quickly, securely, and beautifully.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 animate-buttons">
          <Link
            to="/login"
            className="px-10 py-3 rounded-full bg-primary text-background font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Get Started
          </Link>
          <Link
            to="/feed"
            className="px-10 py-3 rounded-full border border-primary text-primary font-semibold hover:bg-primary hover:text-background shadow-md hover:shadow-lg transition-all duration-300"
          >
            Explore Feed
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-gray-500 text-sm md:text-base">
        &copy; {new Date().getFullYear()} Foundify. All rights reserved.
      </footer>

      {/* Tailwind Animations & Gradient */}
      <style>
        {`
          @keyframes heroText {
            0% { opacity: 0; transform: translateY(40px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes subText {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes buttonFade {
            0% { opacity: 0; transform: translateY(10px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes textGradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-hero-text { animation: heroText 1s ease-out forwards; }
          .animate-subtext { animation: subText 1.2s ease-out forwards; animation-delay: 0.3s; }
          .animate-buttons { animation: buttonFade 1.5s ease-out forwards; animation-delay: 0.6s; }
          .animate-text-gradient { background-size: 200% 200%; animation: textGradient 5s ease infinite; }
        `}
      </style>
    </div>
  );
}
