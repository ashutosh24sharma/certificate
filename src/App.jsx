import React from "react";

export default function App() {
  const certificate = {
    title: "Innovation and Design Thinking Certificate",
    issuer: "ERA Foundation",
    year: "2025",
    image: "/image.png",
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-indigo-900 px-4">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden">

        {/* Centered Certificate Image */}
        <div className="flex justify-center items-center p-4">
          <img
            src={certificate.image}
            alt={certificate.title}
            className="max-w-full h-auto object-contain rounded-lg"
          />
        </div>

        {/* Certificate Info */}
        <div className="p-6 text-center text-white">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            {certificate.title}
          </h1>
          <p className="text-gray-300 text-sm sm:text-base">
            {certificate.issuer} • {certificate.year}
          </p>
        </div>

      </div>
    </div>
  );
}
