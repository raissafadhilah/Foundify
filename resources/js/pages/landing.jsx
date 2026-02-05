import { Link } from "react-router-dom";

export default function Landing(){
  return (
    <div className="min-h-screen bg-background">
      
      <nav className="flex items-center justify-between px-10 py-6">
        <h1 className="text-2xl font-bold text-primary">Foundify</h1>
        <Link
          to="/login"
          className="text-sm font-medium px-5 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition"
        >
          Login
        </Link>
      </nav>

      <section className="flex flex-col items-center text-center mt-24 px-4">
        <h2 className="text-5xl font-bold text-gray-800 leading-tight max-w-3xl">
          Find what was lost. <br /> Return what was found.
        </h2>

        <p className="mt-6 text-lg text-gray-500 max-w-xl">
          Foundify helps people reconnect with their lost items easily and securely.
        </p>

        <div className="mt-10 flex gap-4">
          <Link
            to="/login"
            className="px-7 py-3 rounded-full bg-primary text-white font-medium hover:opacity-90 transition"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
