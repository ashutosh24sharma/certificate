import React from "react";

export default function App() {
  const certificate = {
    title: "Innovation and Design Thinking Certificate",
    issuer: "ERA Foundation",
    year: "2025",
    image: "/image.png", // make sure this is in public folder
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-indigo-900">
      
      {/* Certificate Container */}
      <div className="w-[80vw] h-[80vh] bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl flex flex-col">

        {/* Certificate Image */}
        <div className="flex-1 flex items-center justify-center p-4">
          <img
            src={certificate.image}
            alt={certificate.title}
            className="max-w-full max-h-full object-contain rounded-xl"
          />
        </div>

        {/* Certificate Info */}
        <div className="text-center text-white pb-4 px-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
            {certificate.title}
          </h1>
          <p className="text-gray-300 text-sm sm:text-base mt-1">
            {certificate.issuer} • {certificate.year}
          </p>
        </div>

      </div>
    </div>
  );
}
